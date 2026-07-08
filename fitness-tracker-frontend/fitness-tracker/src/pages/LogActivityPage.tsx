import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthStore } from "@/store/authStore";
import { useLogActivity } from "@/hooks/useActivities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label, Select } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ACTIVITY_TYPES } from "@/types";
import { humanizeActivityType, isMotionActivity } from "@/lib/utils";

const schema = z.object({
  type: z.enum(ACTIVITY_TYPES as [string, ...string[]]),
  duration: z.coerce.number().int().min(1, "Must be at least 1 minute").max(600, "That's over 10 hours — double check"),
  caloriesBurned: z.coerce.number().int().min(0, "Can't be negative").max(5000, "Double check this number"),
  startTime: z.string().min(1, "Pick a start time"),
  // Optional — the AI coach gives noticeably better feedback with these filled in,
  // but nothing here is required to save an activity.
  heartRate: z.coerce.number().int().min(30, "Too low to be realistic").max(240, "Too high to be realistic").optional().or(z.literal("")),
  distance: z.coerce.number().min(0).max(500).optional().or(z.literal("")),
  averageSpeed: z.coerce.number().min(0).max(60).optional().or(z.literal("")),
});

type FormValues = z.infer<typeof schema>;

function nowForInput() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

export function LogActivityPage() {
  const navigate = useNavigate();
  const keyCloakId = useAuthStore((s) => s.keyCloakId);
  const logActivity = useLogActivity();

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      type: "RUNNING",
      duration: 30,
      caloriesBurned: 250,
      startTime: nowForInput(),
      heartRate: "",
      distance: "",
      averageSpeed: "",
    },
  });

  const selectedType = watch("type");
  const showMotionFields = isMotionActivity(selectedType);

  const onSubmit = (values: FormValues) => {
    if (!keyCloakId) return;

    // Only send metrics that actually apply and were filled in — an empty
    // string from an untouched optional field shouldn't become "0" on the wire.
    const additionalMetrics: Record<string, unknown> = {};
    if (values.heartRate !== "" && values.heartRate !== undefined) {
      additionalMetrics.heartRate = values.heartRate;
    }
    if (showMotionFields) {
      if (values.distance !== "" && values.distance !== undefined) {
        additionalMetrics.distance = values.distance;
      }
      if (values.averageSpeed !== "" && values.averageSpeed !== undefined) {
        additionalMetrics.averageSpeed = values.averageSpeed;
      }
    }

    logActivity.mutate(
      {
        userId: keyCloakId,
        type: values.type as (typeof ACTIVITY_TYPES)[number],
        duration: values.duration,
        caloriesBurned: values.caloriesBurned,
        startTime: new Date(values.startTime).toISOString(),
        additionalMetrics: Object.keys(additionalMetrics).length > 0 ? additionalMetrics : undefined,
      },
      { onSuccess: (created) => navigate(`/activities/${created.id}`) }
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-lg mx-auto"
    >
      <h1 className="font-display text-2xl font-semibold mb-1">Log an activity</h1>
      <p className="text-sm text-ink-400 mb-6">
        Fill in the basics — AI feedback generates automatically after you save.
      </p>

      <Card>
        <CardHeader>
          <CardTitle>Session details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div>
              <Label htmlFor="type">Activity type</Label>
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <Select id="type" {...field}>
                    {ACTIVITY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {humanizeActivityType(t)}
                      </option>
                    ))}
                  </Select>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="duration">Duration (minutes)</Label>
                <Input id="duration" type="number" {...register("duration")} disabled={logActivity.isPending} />
                {errors.duration && <p className="text-xs text-ember-600 mt-1">{errors.duration.message}</p>}
              </div>
              <div>
                <Label htmlFor="caloriesBurned">Calories burned</Label>
                <Input id="caloriesBurned" type="number" {...register("caloriesBurned")} disabled={logActivity.isPending} />
                {errors.caloriesBurned && (
                  <p className="text-xs text-ember-600 mt-1">{errors.caloriesBurned.message}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="startTime">Start time</Label>
              <Input id="startTime" type="datetime-local" {...register("startTime")} disabled={logActivity.isPending} />
              {errors.startTime && <p className="text-xs text-ember-600 mt-1">{errors.startTime.message}</p>}
            </div>

            <div className="pt-2 border-t border-ink-100 dark:border-ink-700">
              <p className="text-xs font-medium text-ink-400 uppercase tracking-wide mt-4 mb-3">
                Optional — sharpens your AI feedback
              </p>

              <div>
                <Label htmlFor="heartRate">Average heart rate (bpm)</Label>
                <Input
                  id="heartRate"
                  type="number"
                  placeholder="e.g. 145"
                  {...register("heartRate")}
                  disabled={logActivity.isPending}
                />
                {errors.heartRate && <p className="text-xs text-ember-600 mt-1">{errors.heartRate.message}</p>}
              </div>

              <AnimatePresence>
                {showMotionFields && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-2 gap-4 mt-4 overflow-hidden"
                  >
                    <div>
                      <Label htmlFor="distance">Distance (km)</Label>
                      <Input
                        id="distance"
                        type="number"
                        step="0.1"
                        placeholder="e.g. 8.5"
                        {...register("distance")}
                        disabled={logActivity.isPending}
                      />
                      {errors.distance && <p className="text-xs text-ember-600 mt-1">{errors.distance.message}</p>}
                    </div>
                    <div>
                      <Label htmlFor="averageSpeed">Avg. speed (km/h)</Label>
                      <Input
                        id="averageSpeed"
                        type="number"
                        step="0.1"
                        placeholder="e.g. 11.3"
                        {...register("averageSpeed")}
                        disabled={logActivity.isPending}
                      />
                      {errors.averageSpeed && (
                        <p className="text-xs text-ember-600 mt-1">{errors.averageSpeed.message}</p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Button type="submit" className="w-full" loading={logActivity.isPending} disabled={!keyCloakId}>
              Save activity
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}