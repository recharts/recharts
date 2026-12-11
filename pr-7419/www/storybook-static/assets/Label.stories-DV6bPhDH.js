import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cy3i2hGB.js";import{A as r,j as i}from"./zIndexSlice-CJbRlVJ1.js";import{n as a,t as o}from"./Radar-ClR-jSuc.js";import{n as s,t as c}from"./PolarRadiusAxis-CyeOi67i.js";import{o as l,r as u}from"./Label-B8zBCmfq.js";import{n as d,t as f}from"./PolarGrid-DiFiOrZ_.js";import{n as p,t as m}from"./PolarAngleAxis-DSxLSd0k.js";import{n as h,t as g}from"./CartesianGrid-DSaogkQt.js";import{n as _,t as v}from"./Line-L467BfKw.js";import{n as y,t as b}from"./XAxis-Cx-Upl3Z.js";import{n as x,t as S}from"./YAxis-D1QbGgk1.js";import{n as C,t as w}from"./LineChart-Cmp9unZT.js";import{n as T,t as E}from"./RadarChart-6UEgPAhR.js";import{r as D,t as O}from"./Page-D0Qqgs0_.js";import{n as k,t as A}from"./utils-CtSwg1bo.js";var j;function M(){return(M=t((()=>{j={angle:{description:`Text rotation angle in degrees.
Positive values rotate clockwise, negative values rotate counterclockwise.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`,defaultValue:{summary:`0`}},defaultValue:0},background:{description:"Draws a background behind the label, for example to keep it readable on top of a filled shape.\n\n- `true` draws the background with the styles from the theme's `label.background`.\n  If neither sets a `fill`, the fill is the `pageBackground` color from the theme, or white when no theme is set.\n- An object accepts SVG `<rect>` attributes such as `fill`, `stroke` and `rx`, and a `padding`.\n  It is merged over the theme styles key by key.\n- `false` draws no background, even if the theme turns backgrounds on.\n- `undefined` uses the theme's `label.background`, and draws no background without a theme.\n\nThe background is sized from the rendered text and follows curved label paths.\nIt is not drawn for custom `content`.\n\nIn a chart, the rectangle renders in a zIndex layer below the label,\nso overlapping labels never cover each other's text.",table:{type:{summary:`TextBackgroundProps | false | true`},category:`General`}},children:{description:"The value of label can be set as children or as the `value` prop",table:{type:{summary:`ReactNode`},category:`General`}},className:{control:{type:`text`},table:{type:{summary:`string`},category:`Style`}},content:{description:"If set a React element, the option is the custom React element of rendering label.\nUse an SVG element or component, such as `<text>` or `<g>`.\nHTML elements such as `<div>` are not valid inside the chart SVG and may trigger React DOM warnings.\nTo render HTML, wrap it in an SVG `<foreignObject>` with a `width` and a `height`.\nThe wrapper's `x` and `y` place its top-left corner. To center a 100-by-50 wrapper\nat `(x, y)`, place it at `(x - 50, y - 25)`.\n\nPass `x` and `y` to `<Label>` to position a custom element, or return a wrapper\nfrom a `content` function to set its size and position directly.\nFor a `<LabelList>` inside a `<Bar>`, the function receives the bar's `x` and `y` by default.\nUse `viewBox` to find a different position, such as the center of the bar.",table:{type:{summary:`Function | ReactNode`},category:`General`}},formatter:{description:`Function to customize how content is serialized before rendering.

This should return a renderable text - something that the {@link Text} component can render.
Typically, a string or number.
Custom components are not supported here - use the \`content\` prop instead.`,table:{type:{summary:`Function`},category:`General`}},halo:{description:"Draws an outline around the letters of the label, as a lighter alternative to `background`.\n\n- `true` draws the halo with default styles.\n  The stroke is the `pageBackground` color from the theme, or white when no theme is set.\n- An object accepts `stroke`, `strokeWidth`, `strokeOpacity` and `strokeLinejoin` to set them explicitly.\n- `false` or `undefined` draws no halo.\n\nUnlike `background`, a halo needs no measurement, works during server-side rendering, and works for\nlabels that follow a curved path (`insideStart`, `insideEnd` and `end` in polar charts).",table:{type:{summary:`TextHaloProps | false | true`},category:`General`}},id:{description:"Unique identifier of this component.\nUsed as an HTML attribute `id`.",control:{type:`text`},table:{type:{summary:`string`},category:`General`}},index:{control:{type:`number`},table:{type:{summary:`number`},category:`General`}},labelRef:{table:{type:{summary:`React.RefObject<SVGTextElement> | null`},category:`General`}},offset:{description:`The offset to the specified "position". Direction of the offset depends on the position.`,table:{type:{summary:`number | string`},category:`General`,defaultValue:{summary:`5`}},defaultValue:5},parentViewBox:{table:{type:{summary:`Required<CartesianViewBox> | Required<PolarViewBox>`},category:`General`}},position:{description:`The position of label relative to the view box.`,table:{type:{summary:`"bottom" | "center" | "centerBottom" | "centerTop" | "end" | "inside" | "insideBottom" | "insideBottomLeft" | "insideBottomRight" | "insideEnd" | "insideLeft" | "insideRight" | "insideStart" | "insideTop" | "insideTopLeft" | "insideTopRight" | "left" | "middle" | "outside" | "right" | "top" | { x?: string | number | undefined; y?: string | number | undefined; }`},category:`General`,defaultValue:{summary:`middle`}},defaultValue:`middle`},textBreakAll:{control:{type:`boolean`},table:{type:{summary:`boolean`},category:`General`,defaultValue:{summary:`false`}},defaultValue:!1},value:{description:"The value of label can be set as children or as the `value` prop",table:{type:{summary:`false | null | number | string | true`},category:`General`}},viewBox:{description:`The box of viewing area. Used for positioning.
If undefined, viewBox will be calculated based on surrounding context.`,table:{type:{summary:`Required<CartesianViewBox> | Required<PolarViewBox>`},category:`General`}},zIndex:{description:`Z-Index of this component and its children. The higher the value,
the more on top it will be rendered.
Components with higher zIndex will appear in front of components with lower zIndex.
If undefined or 0, the content is rendered in the default layer without portals.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`,defaultValue:{summary:`2000`}},defaultValue:2e3}}})))()}var N,P,F,I,L;function R(){return(R=t((()=>{N=e(n()),h(),l(),_(),C(),p(),d(),s(),a(),T(),i(),y(),x(),O(),k(),M(),P={argTypes:j,component:u},F={name:`CartesianPositions`,render:e=>N.createElement(r,{width:`100%`,height:400},N.createElement(w,{data:D,margin:{top:100,bottom:100,left:100,right:100}},N.createElement(g,null),N.createElement(v,{type:`monotone`,dataKey:`uv`,stroke:`#111`}),N.createElement(S,{tick:!1}),N.createElement(b,{dataKey:`name`,tick:!1}),N.createElement(u,{value:`Position: ${e.position}`,...e}))),args:{...A(j),position:`center`}},I={render:e=>N.createElement(E,{width:800,height:800,data:D,margin:{top:30,bottom:30,left:100,right:100}},N.createElement(o,{type:`monotone`,dataKey:`uv`,fill:`rgba(0, 200, 200, 0.2)`}),N.createElement(f,null),N.createElement(m,{dataKey:`name`}),N.createElement(c,{tick:!1}),N.createElement(u,{value:`Position: ${e.position}`,...e})),args:{...A(j),position:`center`}},L=[`API`,`PolarPositions`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'CartesianPositions',
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={400}>
        <LineChart data={pageData} margin={{
        top: 100,
        bottom: 100,
        left: 100,
        right: 100
      }}>
          <CartesianGrid />
          <Line type="monotone" dataKey="uv" stroke="#111" />
          <YAxis tick={false} />
          <XAxis dataKey="name" tick={false} />
          <Label value={\`Position: \${args.position}\`} {...args} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LabelArgs),
    position: 'center'
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <RadarChart width={800} height={800} data={pageData} margin={{
      top: 30,
      bottom: 30,
      left: 100,
      right: 100
    }}>
        <Radar type="monotone" dataKey="uv" fill="rgba(0, 200, 200, 0.2)" />
        <PolarGrid />
        <PolarAngleAxis dataKey="name" />
        <PolarRadiusAxis tick={false} />
        <Label value={\`Position: \${args.position}\`} {...args} />
      </RadarChart>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LabelArgs),
    position: 'center'
  }
}`,...I.parameters?.docs?.source}}}})))()}R();export{F as API,I as PolarPositions,L as __namedExportsOrder,P as default};