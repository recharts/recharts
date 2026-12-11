import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cy3i2hGB.js";import{A as r,j as i}from"./zIndexSlice-CJbRlVJ1.js";import{n as a,t as o}from"./Legend-BnTkmP0V.js";import{n as s,t as c}from"./Tooltip-CDTx4W1P.js";import{n as l,t as u}from"./Sector-DA55j595.js";import{o as d,r as f}from"./Label-B8zBCmfq.js";import{i as p,n as m,r as h,t as g}from"./PieChart-CNz5S73t.js";import{i as _,t as v}from"./Page-D0Qqgs0_.js";import{n as y,t as b}from"./utils-CtSwg1bo.js";import{t as x}from"./assertNotNull-cQHNr07s.js";var S;function C(){return(C=t((()=>{S={accessibilityLayer:{description:`Turn on accessibility support for keyboard-only and screen reader users.`,control:{type:`boolean`},table:{type:{summary:`boolean`},category:`General`,defaultValue:{summary:`true`}},defaultValue:!0},barCategoryGap:{description:`The gap between two bar categories, which can be a percent value or a fixed value.`,table:{type:{summary:`number | string`},category:`General`,defaultValue:{summary:`10%`}},defaultValue:`10%`},barGap:{description:`The gap between two bars in the same category.`,table:{type:{summary:`number | string`},category:`General`,defaultValue:{summary:`4`}},defaultValue:4},barSize:{description:`The width or height of each bar. If the barSize is not specified, the size of the
bar will be calculated by the barCategoryGap, barGap and the quantity of bar groups.`,table:{type:{summary:`number | string`},category:`General`}},children:{table:{type:{summary:`ReactNode`},category:`General`}},className:{control:{type:`text`},table:{type:{summary:`string`},category:`Style`}},cursor:{description:'The CSS cursor style applied to the chart container.\nUseful for setting the mouse cursor when hovering over the chart (e.g. `"pointer"`, `"crosshair"`).',table:{type:{summary:`(union of 45 variants)`},category:`General`}},cx:{description:`The x-coordinate of center. If set a percentage, the final value is obtained by multiplying the percentage of width.`,table:{type:{summary:`number | string`},category:`General`,defaultValue:{summary:`50%`}},defaultValue:`50%`},cy:{description:`The y-coordinate of center. If set a percentage, the final value is obtained by multiplying the percentage of height.`,table:{type:{summary:`number | string`},category:`General`,defaultValue:{summary:`50%`}},defaultValue:`50%`},data:{description:`The source data. Each element should be an object.
The properties of each object represent the values of different data dimensions.

Use the \`dataKey\` prop to specify which properties to use.`,table:{type:{summary:`ReadonlyArray<DataPointType>`},category:`General`}},dataKey:{table:{type:{summary:`Function | number | string`},category:`General`}},desc:{control:{type:`text`},table:{type:{summary:`string`},category:`General`}},endAngle:{description:`Angle, in degrees, at which the chart should end.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`,defaultValue:{summary:`360`}},defaultValue:360},height:{description:`The height of chart container.
Can be a number or a percent string like "100%".`,table:{type:{summary:"`${number}%` | number"},category:`General`}},id:{control:{type:`text`},table:{type:{summary:`string`},category:`General`}},innerRadius:{description:`The inner radius of the chart.
If set a percentage, the final value is obtained by multiplying the percentage of maxRadius which is calculated by the width, height, cx, cy.`,table:{type:{summary:`number | string`},category:`General`,defaultValue:{summary:`0`}},defaultValue:0},layout:{description:`The layout of chart defines the orientation of axes, graphical items, and tooltip.`,table:{type:{summary:`"centric" | "radial"`},category:`General`,defaultValue:{summary:`centric`}},defaultValue:`centric`},margin:{description:`Empty space around the container.`,table:{type:{summary:`Partial<Margin>`},category:`General`,defaultValue:{summary:`{"top":5,"right":5,"bottom":5,"left":5}`}},defaultValue:{top:5,right:5,bottom:5,left:5}},maxBarSize:{control:{type:`number`},table:{type:{summary:`number`},category:`General`}},onClick:{description:`The customized event handler of click in this chart.`,table:{type:{summary:`CategoricalChartFunc<React.MouseEvent<SVGGraphicsElement, MouseEvent>>`},category:`Events`}},onContextMenu:{description:`The customized event handler of contextmenu in this chart.`,table:{type:{summary:`CategoricalChartFunc<React.MouseEvent<SVGGraphicsElement, MouseEvent>>`},category:`Events`}},onDoubleClick:{description:`The customized event handler of dblclick in this chart.`,table:{type:{summary:`CategoricalChartFunc<React.MouseEvent<SVGGraphicsElement, MouseEvent>>`},category:`Events`}},onMouseDown:{description:`The customized event handler of mousedown in this chart.`,table:{type:{summary:`CategoricalChartFunc<React.MouseEvent<SVGGraphicsElement, MouseEvent>>`},category:`Events`}},onMouseEnter:{description:`The customized event handler of mouseenter in this chart.`,table:{type:{summary:`CategoricalChartFunc<React.MouseEvent<SVGGraphicsElement, MouseEvent>>`},category:`Events`}},onMouseLeave:{description:`The customized event handler of mouseleave in this chart.`,table:{type:{summary:`CategoricalChartFunc<React.MouseEvent<SVGGraphicsElement, MouseEvent>>`},category:`Events`}},onMouseMove:{description:`The customized event handler of mousemove in this chart.`,table:{type:{summary:`CategoricalChartFunc<React.MouseEvent<SVGGraphicsElement, MouseEvent>>`},category:`Events`}},onMouseUp:{description:`The customized event handler of mouseup in this chart.`,table:{type:{summary:`CategoricalChartFunc<React.MouseEvent<SVGGraphicsElement, MouseEvent>>`},category:`Events`}},onTouchEnd:{description:`The customized event handler of touchend in this chart.`,table:{type:{summary:`CategoricalChartFunc<React.TouchEvent<SVGGraphicsElement>>`},category:`Events`}},onTouchMove:{description:`The customized event handler of touchmove in this chart.`,table:{type:{summary:`CategoricalChartFunc<React.TouchEvent<SVGGraphicsElement>>`},category:`Events`}},onTouchStart:{description:`The customized event handler of touchstart in this chart.`,table:{type:{summary:`CategoricalChartFunc<React.TouchEvent<SVGGraphicsElement>>`},category:`Events`}},outerRadius:{description:`The outer radius of the chart.
If set a percentage, the final value is obtained by multiplying the percentage of maxRadius which is calculated by the width, height, cx, cy.`,table:{type:{summary:`number | string`},category:`General`,defaultValue:{summary:`80%`}},defaultValue:`80%`},overflow:{description:'Controls clipping on the root SVG (for example, `"visible"` to show marks beyond the chart bounds).',table:{type:{summary:`number | string`},category:`General`}},ref:{table:{type:{summary:`Function | React.RefObject<SVGSVGElement> | null`},category:`General`}},responsive:{description:`If true, then it will listen to container size changes and adapt the SVG chart accordingly.
If false, then it renders the chart at the specified width and height and will stay that way
even if the container size changes.

This is similar to ResponsiveContainer but without the need for an extra wrapper component.
The \`responsive\` prop also uses standard CSS sizing rules, instead of custom resolution logic (like ResponsiveContainer does).`,control:{type:`boolean`},table:{type:{summary:`boolean`},category:`General`,defaultValue:{summary:`false`}},defaultValue:!1},reverseStackOrder:{control:{type:`boolean`},table:{type:{summary:`boolean`},category:`General`,defaultValue:{summary:`false`}},defaultValue:!1},role:{control:{type:`text`},table:{type:{summary:`string`},category:`General`}},stackOffset:{control:{type:`select`},options:[`none`,`sign`,`expand`,`wiggle`,`silhouette`,`positive`],table:{type:{summary:`"expand" | "none" | "positive" | "sign" | "silhouette" | "wiggle"`},category:`General`,defaultValue:{summary:`none`}},defaultValue:`none`},startAngle:{description:`Angle in degrees from which the chart should start.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`,defaultValue:{summary:`0`}},defaultValue:0},style:{table:{type:{summary:`React.CSSProperties`},category:`Style`}},syncId:{description:`Charts with the same syncId synchronize Tooltip, Brush, and zoom viewport changes.
Zoom copies both dimensions of the viewport as normalized fractions, so charts with different data domains show the same relative portion of their own
data, and a chart mounted after a change keeps its own viewport until the next change.`,table:{type:{summary:`number | string`},category:`General`}},syncMethod:{description:`Customize how charts synchronize tooltip events. Zoom synchronization is independent of this
setting: it copies normalized viewport fractions, so charts with different data domains or
lengths show the same relative portion of their own data.

- \`index\`: synchronize using the data index in the data array. Index expects that all data has the same length.
- \`value\`: synchronize using the data value on the categorical axis (XAxis in horizontal layout, YAxis in vertical layout).
  The receiving chart only shows a tooltip when one of its own ticks exactly matches the hovered value.
- function: a custom sync method \`(ticks, data) => number\`. It is called in the receiving chart with that chart's
  tooltip ticks and the interaction from the source chart, where \`data.activeLabel\` is the hovered value.
  Return the index of the tick to activate. Return an index outside the ticks array (for example \`-1\`)
  to hide the tooltip in the receiving chart. Use this when synchronized charts have different data,
  for example to snap to the nearest date.`,table:{type:{summary:`"index" | "value" | Function`},category:`General`,defaultValue:{summary:`index`}},defaultValue:`index`},tabIndex:{description:`If and where the chart should appear in the tab order`,control:{type:`number`},table:{type:{summary:`number`},category:`General`}},throttleDelay:{description:`Decides the time interval to throttle events.
Only events defined in \`throttledEvents\` prop are throttled.
All other events are executed immediately/synchronously.

Options:
- \`number\`: the time interval in milliseconds
- \`'raf'\`: use requestAnimationFrame to schedule updates.`,table:{type:{summary:`"raf" | number`},category:`General`,defaultValue:{summary:`raf`}},defaultValue:`raf`},throttledEvents:{description:`Defines which events should be throttled.
Events not in this list will not be throttled.

Use the special value \`'all'\` to throttle all events. Empty array means no events are throttled.

Use the prop \`throttleDelay\` to define the throttling interval.

If an event is on this list, then you lose the opportunity to access the event synchronously.
Which means that if you want to call \`e.preventDefault()\` or \`e.stopPropagation()\` inside the event handler,
then that event handler must not be in this list.`,table:{type:{summary:`"all" | Array<keyof GlobalEventHandlersEventMap>`},category:`General`,defaultValue:{summary:`["mousemove","touchmove","pointermove","scroll","wheel"]`}},defaultValue:[`mousemove`,`touchmove`,`pointermove`,`scroll`,`wheel`]},title:{control:{type:`text`},table:{type:{summary:`string`},category:`General`}},width:{description:`The width of chart container.
Can be a number or a percent string like "100%".`,table:{type:{summary:"`${number}%` | number"},category:`General`}}}})))()}var w,T,E,D,O,k;function A(){return(A=t((()=>{w=e(n()),d(),a(),p(),m(),i(),l(),s(),v(),y(),C(),T={argTypes:S,component:g},E={name:`Simple`,render:e=>{let{data:t,activeShape:n}=e;return w.createElement(r,{width:`100%`,height:400},w.createElement(g,e,w.createElement(h,{data:t,dataKey:`uv`,shape:({isActive:e,...t})=>w.createElement(u,{...t,fill:e?n.fill:t.fill})}),w.createElement(c,{defaultIndex:3})))},args:{...b(S),data:_,activeShape:{fill:`red`},margin:{top:0,right:0,bottom:0,left:0}}},D={render:e=>w.createElement(g,e,w.createElement(h,{data:e.data,dataKey:`uv`,nameKey:`name`,innerRadius:50,outerRadius:80,cornerRadius:8},w.createElement(f,{position:`center`,fill:`#000`,fontSize:12,fontWeight:`bold`,dy:-7},`Donut`),w.createElement(f,{position:`center`,fontSize:12,fontWeight:`bold`,dy:8},`Chart`),w.createElement(o,{align:`right`,verticalAlign:`middle`,layout:`vertical`}))),args:{...b(S),width:500,height:300,data:_}},O={render:e=>{let t=[{x:{value:1},name:`x1`,fill:`blue`},{x:{value:2},name:`x2`,fill:`red`},{x:{value:3},name:`x3`,fill:`green`}],n=[{y:{value:3},name:`y1`,fill:`blue`},{y:{value:2},name:`y2`,fill:`red`},{y:{value:1},name:`y3`,fill:`green`}],r=e=>(x(e.x),e.x.value),i=e=>(x(e.y),e.y.value),[a,s]=(0,w.useState)(!1),[l,u]=(0,w.useState)(!0);return w.createElement(w.Fragment,null,w.createElement(`button`,{type:`button`,onClick:()=>{s(!1),u(!0)}},`Use data1`),w.createElement(`button`,{type:`button`,onClick:()=>{s(!0),u(!0)}},`Use data2`),w.createElement(`button`,{type:`button`,onClick:()=>{u(!1)}},`Hide`),w.createElement(g,{...e,data:a?n:t},w.createElement(c,null),w.createElement(o,null),w.createElement(h,{data:a?n:t,name:`Animated line`,hide:!l,type:`monotone`,dataKey:a?i:r,stroke:`#8884d8`,strokeDasharray:`5 5`,label:{fill:`red`},animationDuration:3e3})))},args:{...b(S),width:500,height:300,margin:{top:30,right:30,left:20,bottom:5}}},k=[`API`,`Donut`,`ChangingDataKey`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'Simple',
  render: (args: Record<string, any>) => {
    const {
      data,
      activeShape
    } = args;
    return <ResponsiveContainer width="100%" height={400}>
        <PieChart {...args}>
          <Pie data={data} dataKey="uv" shape={({
          isActive,
          ...props
        }) => {
          return <Sector {...props} fill={isActive ? activeShape.fill : props.fill} />;
        }} />
          <Tooltip defaultIndex={3} />
        </PieChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(PieChartArgs),
    data: pageDataWithFillColor,
    activeShape: {
      fill: 'red'
    },
    margin: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: (args: Record<string, any>) => {
    return <PieChart {...args}>
        <Pie data={args.data} dataKey="uv" nameKey="name" innerRadius={50} outerRadius={80} cornerRadius={8}>
          <Label position="center" fill="#000" fontSize={12} fontWeight="bold" dy={-7}>
            Donut
          </Label>
          <Label position="center" fontSize={12} fontWeight="bold" dy={8}>
            Chart
          </Label>
          <Legend align="right" verticalAlign="middle" layout="vertical" />
        </Pie>
      </PieChart>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(PieChartArgs),
    width: 500,
    height: 300,
    data: pageDataWithFillColor
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: (args: Record<string, any>) => {
    type MockDataType = {
      x?: {
        value: number;
      };
      y?: {
        value: number;
      };
      name: string;
      fill: string;
    };
    const data1: ReadonlyArray<MockDataType> = [{
      x: {
        value: 1
      },
      name: 'x1',
      fill: 'blue'
    }, {
      x: {
        value: 2
      },
      name: 'x2',
      fill: 'red'
    }, {
      x: {
        value: 3
      },
      name: 'x3',
      fill: 'green'
    }];
    const data2: ReadonlyArray<MockDataType> = [{
      y: {
        value: 3
      },
      name: 'y1',
      fill: 'blue'
    }, {
      y: {
        value: 2
      },
      name: 'y2',
      fill: 'red'
    }, {
      y: {
        value: 1
      },
      name: 'y3',
      fill: 'green'
    }];
    const dataKey1 = (d: MockDataType) => {
      assertNotNull(d.x);
      return d.x.value;
    };
    const dataKey2 = (d: MockDataType) => {
      assertNotNull(d.y);
      return d.y.value;
    };
    const [useData2, setUseData2] = useState(false);
    const [visible, setVisible] = useState(true);
    return <>
        <button type="button" onClick={() => {
        setUseData2(false);
        setVisible(true);
      }}>
          Use data1
        </button>
        <button type="button" onClick={() => {
        setUseData2(true);
        setVisible(true);
      }}>
          Use data2
        </button>
        <button type="button" onClick={() => {
        setVisible(false);
      }}>
          Hide
        </button>
        <PieChart {...args} data={useData2 ? data2 : data1}>
          <Tooltip />
          <Legend />
          <Pie data={useData2 ? data2 : data1} name="Animated line" hide={!visible} type="monotone" dataKey={useData2 ? dataKey2 : dataKey1} stroke="#8884d8" strokeDasharray="5 5" label={{
          fill: 'red'
        }} animationDuration={3000} />
        </PieChart>
      </>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(PieChartArgs),
    width: 500,
    height: 300,
    margin: {
      top: 30,
      right: 30,
      left: 20,
      bottom: 5
    }
  }
}`,...O.parameters?.docs?.source}}}})))()}A();export{E as API,O as ChangingDataKey,D as Donut,k as __namedExportsOrder,T as default};