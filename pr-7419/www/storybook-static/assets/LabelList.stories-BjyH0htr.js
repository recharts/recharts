import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cy3i2hGB.js";import{A as r,j as i}from"./zIndexSlice-CJbRlVJ1.js";import{n as a,t as o}from"./Radar-ClR-jSuc.js";import{n as s,t as c}from"./PolarRadiusAxis-CyeOi67i.js";import{_ as l,x as u}from"./dataEntryStyles-BH2_nHwk.js";import{n as d,t as f}from"./PolarGrid-DiFiOrZ_.js";import{n as p,t as m}from"./PolarAngleAxis-DSxLSd0k.js";import{n as h,t as g}from"./CartesianGrid-DSaogkQt.js";import{n as _,t as v}from"./Line-L467BfKw.js";import{n as y,t as b}from"./Bar-D4KQiqCy.js";import{n as x,t as S}from"./XAxis-Cx-Upl3Z.js";import{n as C,t as w}from"./YAxis-D1QbGgk1.js";import{n as T,t as E}from"./LineChart-Cmp9unZT.js";import{n as D,t as O}from"./BarChart-BmUxxh_l.js";import{n as k,t as A}from"./RadarChart-6UEgPAhR.js";import{r as j,s as M,t as N}from"./Page-D0Qqgs0_.js";import{n as P,t as F}from"./utils-CtSwg1bo.js";var I;function L(){return(L=t((()=>{I={angle:{description:`Text rotation angle in degrees.
Positive values rotate clockwise, negative values rotate counterclockwise.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`,defaultValue:{summary:`0`}},defaultValue:0},background:{description:"Draws a rectangle behind each label, for example to keep labels readable on top of filled shapes.\n\n- `true` draws the background with the styles from the theme's `graphicalItems[n].label.background`.\n  If neither sets a `fill`, the fill is the `pageBackground` color from the theme, or white when no theme is set.\n- An object accepts SVG `<rect>` attributes such as `fill`, `stroke` and `rx`, and a `padding`.\n  It is merged over the theme styles key by key.\n- `false` draws no background, even if the theme turns backgrounds on.\n- `undefined` uses the theme's `graphicalItems[n].label.background`, and draws no background without a theme.\n\nEach background is sized from its rendered label and follows curved label paths.\nIt is not drawn for custom `content`.\n\nIn a chart, the rectangles render in a zIndex layer below the labels,\nso overlapping labels never cover each other's text.",table:{type:{summary:`TextBackgroundProps | false | true`},category:`General`}},clockWise:{description:`The parameter to calculate the view box of label in radial charts.`,control:{type:`boolean`},table:{type:{summary:`boolean`},category:`General`}},content:{description:"If set a React element, the option is the customized React element of rendering each label.\nUse an SVG element or component, such as `<text>` or `<g>`.\nHTML elements such as `<div>` are not valid inside the chart SVG and may trigger React DOM warnings.\nIf set to a function, the function is called once for each item",table:{type:{summary:`Function | ReactNode`},category:`General`}},dataKey:{description:`Decides how to extract the value of each label from the data:
- \`string\`: the name of the field in the data object;
- \`number\`: the index of the field in the data;
- \`function\`: a function that receives the data object and returns the value of each label.

If set, then valueAccessor will be ignored.

Scatter requires this prop to be set.
Other graphical components will show the same value as the dataKey of the component by default.`,table:{type:{summary:`Function | number | string`},category:`General`}},fill:{description:'The text color of every label. It wins over the theme.\n\nWithout it, and without a theme, each label takes the fill of its data entry, if there is one.\n\nWith a theme, a `fill` in the theme\'s `graphicalItems[n].label.style` applies first.\nOtherwise each label picks a color automatically:\n- A label on top of a filled shape (Bar, Funnel, Pie, RadialBar) takes the `pageBackground` color,\n  or the `typography` color if there is no page background.\n  A shape with `fill="none"` or `transparent` is not filled, so its labels count as next to it.\n- A label next to its shape, and every label of Line, Area, Radar and Scatter, takes the color of its shape.\n- A label with a `background` or `halo` takes the color of its shape too.\n- A label at an `{ x, y }` position takes the `typography` color.\n\nCustom `content` receives the resolved color as its `fill` prop.',control:{type:`color`},table:{type:{summary:`string`},category:`Style`}},formatter:{description:`Function to customize how content is serialized before rendering.

This should return a renderable text - something that the {@link Text} component can render.
Typically, a string or number.
Custom components are not supported here - use the \`content\` prop instead.`,table:{type:{summary:`Function`},category:`General`}},halo:{description:"Draws an outline around the letters of each label, as a lighter alternative to `background`.\n\n- `true` draws the halo with default styles.\n  The stroke is the `pageBackground` color from the theme, or white when no theme is set.\n- An object accepts `stroke`, `strokeWidth`, `strokeOpacity` and `strokeLinejoin` to set them explicitly.\n- `false` or `undefined` draws no halo.\n\nUnlike `background`, a halo needs no measurement, works during server-side rendering, and works for\nlabels that follow a curved path (`insideStart`, `insideEnd` and `end` in polar charts).",table:{type:{summary:`TextHaloProps | false | true`},category:`General`}},id:{description:"Unique identifier of this component.\nUsed as an HTML attribute `id`.",control:{type:`text`},table:{type:{summary:`string`},category:`General`}},offset:{description:`The offset to the specified "position".
Direction of the offset depends on the position.`,table:{type:{summary:`number | string`},category:`General`,defaultValue:{summary:`5`}},defaultValue:5},position:{description:`The position of label relative to the view box.`,table:{type:{summary:`"bottom" | "center" | "centerBottom" | "centerTop" | "end" | "inside" | "insideBottom" | "insideBottomLeft" | "insideBottomRight" | "insideEnd" | "insideLeft" | "insideRight" | "insideStart" | "insideTop" | "insideTopLeft" | "insideTopRight" | "left" | "middle" | "outside" | "right" | "top" | { x?: string | number | undefined; y?: string | number | undefined; }`},category:`General`,defaultValue:{summary:`middle`}},defaultValue:`middle`},textBreakAll:{control:{type:`boolean`},table:{type:{summary:`boolean`},category:`General`,defaultValue:{summary:`false`}},defaultValue:!1},valueAccessor:{description:`The accessor function to get the value of each label. Is ignored if dataKey is specified.`,table:{type:{summary:`Function`},category:`General`}},zIndex:{description:`Z-Index of this component and its children. The higher the value,
the more on top it will be rendered.
Components with higher zIndex will appear in front of components with lower zIndex.
If undefined or 0, the content is rendered in the default layer without portals.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`,defaultValue:{summary:`2000`}},defaultValue:2e3}}})))()}var R,z,B,V,H,U,W,G;function K(){return(K=t((()=>{R=e(n()),y(),D(),h(),u(),_(),T(),p(),d(),s(),a(),k(),i(),x(),C(),N(),P(),L(),z={argTypes:I,component:l},B={render:e=>{let[t,n]=[600,300];return R.createElement(r,{width:`100%`,height:n},R.createElement(E,{width:t,height:n,margin:{top:20,right:20,bottom:20,left:20},data:j},R.createElement(S,{dataKey:`name`}),R.createElement(w,null),R.createElement(v,{dataKey:`uv`},R.createElement(l,e))))},args:{...F(I),dataKey:`uv`,position:`top`,offset:5,angle:0,textBreakAll:!1,zIndex:2e3}},V={render:e=>{let[t,n]=[600,300];return R.createElement(r,{width:`100%`,height:n},R.createElement(O,{width:t,height:n,margin:{top:20,right:20,bottom:20,left:20},data:j},R.createElement(g,{strokeDasharray:`3 3`}),R.createElement(S,{dataKey:`name`}),R.createElement(w,null),R.createElement(b,{dataKey:`uv`,fill:`#8884d8`},R.createElement(l,e))))},args:{...F(I),dataKey:`uv`,position:`top`,offset:5}},H={render:e=>R.createElement(A,{width:500,height:400,data:M},R.createElement(f,null),R.createElement(m,{dataKey:`subject`}),R.createElement(c,null),R.createElement(o,{name:`A`,dataKey:`A`,stroke:`#8884d8`,fill:`#8884d8`,fillOpacity:.6},R.createElement(l,e))),args:{...F(I),dataKey:`A`,position:`outside`,clockWise:!0}},U={render:e=>{let t=e=>{let{x:t,y:n,width:r,value:i}=e;if(i==null)return null;let a=Number(t)+Number(r)/2,o=Number(n)-14;return R.createElement(`g`,null,R.createElement(`circle`,{cx:a,cy:o,r:10,fill:`#8884d8`}),R.createElement(`text`,{x:a,y:o,fill:`#fff`,textAnchor:`middle`,dominantBaseline:`middle`,fontSize:10},i))},[n,i]=[600,300];return R.createElement(r,{width:`100%`,height:i},R.createElement(O,{width:n,height:i,margin:{top:30,right:20,bottom:20,left:20},data:j},R.createElement(g,{strokeDasharray:`3 3`}),R.createElement(S,{dataKey:`name`}),R.createElement(w,null),R.createElement(b,{dataKey:`pv`,fill:`#82ca9d`},R.createElement(l,{...e,content:t}))))},args:{...F(I),dataKey:`pv`}},W={render:e=>{let[t,n]=[600,300];return R.createElement(r,{width:`100%`,height:n},R.createElement(O,{width:t,height:n,margin:{top:20,right:20,bottom:20,left:20},data:j},R.createElement(g,{strokeDasharray:`3 3`}),R.createElement(S,{dataKey:`name`}),R.createElement(w,null),R.createElement(b,{dataKey:`uv`,fill:`#8884d8`},R.createElement(l,{...e,formatter:e=>e==null?``:`${e} visitors`}))))},args:{...F(I),dataKey:`uv`,position:`top`}},G=[`API`,`OnBarChart`,`OnRadarChart`,`WithCustomContent`,`WithFormatter`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const [surfaceWidth, surfaceHeight] = [600, 300];
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <LineChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={pageData}>
          <XAxis dataKey="name" />
          <YAxis />
          {/* The target component */}
          <Line dataKey="uv">
            <LabelList {...args} />
          </Line>
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LabelListArgs),
    // This API story should have explicit values for all props
    dataKey: 'uv',
    position: 'top',
    offset: 5,
    angle: 0,
    textBreakAll: false,
    zIndex: 2000
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const [surfaceWidth, surfaceHeight] = [600, 300];
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <BarChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={pageData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          {/* The target component */}
          <Bar dataKey="uv" fill="#8884d8">
            <LabelList {...args} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LabelListArgs),
    dataKey: 'uv',
    position: 'top',
    offset: 5
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <RadarChart width={500} height={400} data={subjectData}>
        <PolarGrid />
        <PolarAngleAxis dataKey="subject" />
        <PolarRadiusAxis />
        {/* The target component */}
        <Radar name="A" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6}>
          <LabelList {...args} />
        </Radar>
      </RadarChart>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LabelListArgs),
    dataKey: 'A',
    position: 'outside',
    clockWise: true
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const renderCustomLabel = (props: LabelProps) => {
      const {
        x,
        y,
        width,
        value
      } = props;
      if (value == null) {
        return null;
      }
      const xPos = Number(x) + Number(width) / 2;
      const yPos = Number(y) - 14;
      return <g>
          <circle cx={xPos} cy={yPos} r={10} fill="#8884d8" />
          <text x={xPos} y={yPos} fill="#fff" textAnchor="middle" dominantBaseline="middle" fontSize={10}>
            {value}
          </text>
        </g>;
    };
    const [surfaceWidth, surfaceHeight] = [600, 300];
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <BarChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 30,
        right: 20,
        bottom: 20,
        left: 20
      }} data={pageData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          {/* The target component with custom content renderer */}
          <Bar dataKey="pv" fill="#82ca9d">
            <LabelList {...args} content={renderCustomLabel} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LabelListArgs),
    dataKey: 'pv'
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const [surfaceWidth, surfaceHeight] = [600, 300];
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <BarChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={pageData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          {/* The target component with formatter */}
          <Bar dataKey="uv" fill="#8884d8">
            <LabelList {...args} formatter={value => value != null ? \`\${value} visitors\` : ''} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LabelListArgs),
    dataKey: 'uv',
    position: 'top'
  }
}`,...W.parameters?.docs?.source}}}})))()}K();export{B as API,V as OnBarChart,H as OnRadarChart,U as WithCustomContent,W as WithFormatter,G as __namedExportsOrder,z as default};