import{R as e}from"./iframe-VOe1nMuu.js";import{g as c}from"./utils-ePvtT4un.js";import{L as n}from"./Label-nPmSgcp8.js";import{R as h}from"./zIndexSlice-CUoPRfsy.js";import{L as g}from"./LineChart-jw2D7tCQ.js";import{p as u}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-Zpm9lrgT.js";import{L as y}from"./Line-CLJUa5JG.js";import{Y as b}from"./YAxis-EHWs43I_.js";import{X as w}from"./XAxis-D5hOizDw.js";import{R as x}from"./RadarChart-DJy--ydZ.js";import{R as v}from"./Radar-eQJHkbAG.js";import{P as k}from"./PolarGrid-Dx-4jjQT.js";import{P as R}from"./PolarAngleAxis-CCQwN60C.js";import{P as T}from"./PolarRadiusAxis-RJXBlt6n.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-fx7I8pib.js";import"./get-DkFe6FfX.js";import"./Text-DQaELCIa.js";import"./ZIndexLayer-oHnQVygP.js";import"./index-Dy6eY2V4.js";import"./index-BPjLXwh6.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-vONKvU83.js";import"./redux-toolkit.esm-BHZwr-qF.js";import"./RechartsWrapper-BKcG05ZG.js";import"./axisSelectors-CTNMWpEd.js";import"./diverging-DjXyNMUD.js";import"./index-BSKXG_dp.js";import"./index-BfoO6L3h.js";import"./renderedTicksSlice-DlJXnHEo.js";import"./index-mJv4s4Jo.js";import"./fillDefinitions-Y2CF4siJ.js";import"./CartesianChart-c2lxqIlL.js";import"./chartDataContext-DVK_3D31.js";import"./CategoricalChart-Bb7jSQuF.js";import"./CartesianAxis-Vjetyfr4.js";import"./tags-1ets24TJ.js";import"./Layer-159wcAB1.js";import"./types-DfmHYHpB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-bY7R_-io.js";import"./dataEntryStyles-w0cQEc8b.js";import"./Curve-CQmT_NHH.js";import"./step-BEcx5Euq.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CmuIejdS.js";import"./ActivePoints-DzMYRHaj.js";import"./Dot-BRQ6DUON.js";import"./Symbols-e4s0_Hp4.js";import"./symbol-DsaT1ahi.js";import"./activeStyles-Ddjk8B3W.js";import"./ErrorBarContext-BLyKgRUv.js";import"./SetGraphicalItem-CbpjkWJ-.js";import"./ActiveShapeUtils-BJH9ZYyS.js";import"./useEffectiveDataKey-CU62c4qm.js";import"./PolarChart-xd_GqfNe.js";import"./Polygon-XqD8gxh0.js";import"./polarScaleSelectors-CQZq17SM.js";import"./polarSelectors-CTmAt6FO.js";import"./maxBy-BcPJry0p.js";const o={angle:{description:`Text rotation angle in degrees.
Positive values rotate clockwise, negative values rotate counterclockwise.`,control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"0"}},defaultValue:0},background:{description:"Draws a background behind the label, for example to keep it readable on top of a filled shape.\n\n- `true` draws the background with the styles from the theme's `label.background`.\n  If neither sets a `fill`, the fill is the `pageBackground` color from the theme, or white when no theme is set.\n- An object accepts SVG `<rect>` attributes such as `fill`, `stroke` and `rx`, and a `padding`.\n  It is merged over the theme styles key by key.\n- `false` draws no background, even if the theme turns backgrounds on.\n- `undefined` uses the theme's `label.background`, and draws no background without a theme.\n\nThe background is sized from the rendered text and follows curved label paths.\nIt is not drawn for custom `content`.\n\nIn a chart, the rectangle renders in a zIndex layer below the label,\nso overlapping labels never cover each other's text.",table:{type:{summary:"TextBackgroundProps | false | true"},category:"General"}},children:{description:"The value of label can be set as children or as the `value` prop",table:{type:{summary:"ReactNode"},category:"General"}},className:{control:{type:"text"},table:{type:{summary:"string"},category:"Style"}},content:{description:"If set a React element, the option is the custom React element of rendering label.\nUse an SVG element or component, such as `<text>` or `<g>`.\nHTML elements such as `<div>` are not valid inside the chart SVG and may trigger React DOM warnings.\nTo render HTML, wrap it in an SVG `<foreignObject>` with a `width` and a `height`.\nThe wrapper's `x` and `y` place its top-left corner. To center a 100-by-50 wrapper\nat `(x, y)`, place it at `(x - 50, y - 25)`.\n\nPass `x` and `y` to `<Label>` to position a custom element, or return a wrapper\nfrom a `content` function to set its size and position directly.\nFor a `<LabelList>` inside a `<Bar>`, the function receives the bar's `x` and `y` by default.\nUse `viewBox` to find a different position, such as the center of the bar.",table:{type:{summary:"Function | ReactNode"},category:"General"}},formatter:{description:`Function to customize how content is serialized before rendering.

This should return a renderable text - something that the {@link Text} component can render.
Typically, a string or number.
Custom components are not supported here - use the \`content\` prop instead.`,table:{type:{summary:"Function"},category:"General"}},halo:{description:"Draws an outline around the letters of the label, as a lighter alternative to `background`.\n\n- `true` draws the halo with default styles.\n  The stroke is the `pageBackground` color from the theme, or white when no theme is set.\n- An object accepts `stroke`, `strokeWidth`, `strokeOpacity` and `strokeLinejoin` to set them explicitly.\n- `false` or `undefined` draws no halo.\n\nUnlike `background`, a halo needs no measurement, works during server-side rendering, and works for\nlabels that follow a curved path (`insideStart`, `insideEnd` and `end` in polar charts).",table:{type:{summary:"TextHaloProps | false | true"},category:"General"}},id:{description:"Unique identifier of this component.\nUsed as an HTML attribute `id`.",control:{type:"text"},table:{type:{summary:"string"},category:"General"}},index:{control:{type:"number"},table:{type:{summary:"number"},category:"General"}},labelRef:{table:{type:{summary:"React.RefObject<SVGTextElement> | null"},category:"General"}},offset:{description:'The offset to the specified "position". Direction of the offset depends on the position.',table:{type:{summary:"number | string"},category:"General",defaultValue:{summary:"5"}},defaultValue:5},parentViewBox:{table:{type:{summary:"Required<CartesianViewBox> | Required<PolarViewBox>"},category:"General"}},position:{description:"The position of label relative to the view box.",table:{type:{summary:'"bottom" | "center" | "centerBottom" | "centerTop" | "end" | "inside" | "insideBottom" | "insideBottomLeft" | "insideBottomRight" | "insideEnd" | "insideLeft" | "insideRight" | "insideStart" | "insideTop" | "insideTopLeft" | "insideTopRight" | "left" | "middle" | "outside" | "right" | "top" | { x?: string | number | undefined; y?: string | number | undefined; }'},category:"General",defaultValue:{summary:"middle"}},defaultValue:"middle"},textBreakAll:{control:{type:"boolean"},table:{type:{summary:"boolean"},category:"General",defaultValue:{summary:"false"}},defaultValue:!1},value:{description:"The value of label can be set as children or as the `value` prop",table:{type:{summary:"false | null | number | string | true"},category:"General"}},viewBox:{description:`The box of viewing area. Used for positioning.
If undefined, viewBox will be calculated based on surrounding context.`,table:{type:{summary:"Required<CartesianViewBox> | Required<PolarViewBox>"},category:"General"}},zIndex:{description:`Z-Index of this component and its children. The higher the value,
the more on top it will be rendered.
Components with higher zIndex will appear in front of components with lower zIndex.
If undefined or 0, the content is rendered in the default layer without portals.`,control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"2000"}},defaultValue:2e3}},Ee={argTypes:o,component:n},r={name:"CartesianPositions",render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:u,margin:{top:100,bottom:100,left:100,right:100}},e.createElement(f,null),e.createElement(y,{type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(b,{tick:!1}),e.createElement(w,{dataKey:"name",tick:!1}),e.createElement(n,{value:`Position: ${t.position}`,...t}))),args:{...c(o),position:"center"}},a={render:t=>e.createElement(x,{width:800,height:800,data:u,margin:{top:30,bottom:30,left:100,right:100}},e.createElement(v,{type:"monotone",dataKey:"uv",fill:"rgba(0, 200, 200, 0.2)"}),e.createElement(k,null),e.createElement(R,{dataKey:"name"}),e.createElement(T,{tick:!1}),e.createElement(n,{value:`Position: ${t.position}`,...t})),args:{...c(o),position:"center"}},Ie=["API","PolarPositions"];var i,s,l;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(l=(s=r.parameters)==null?void 0:s.docs)==null?void 0:l.source}}};var m,d,p;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(d=a.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};export{r as API,a as PolarPositions,Ie as __namedExportsOrder,Ee as default};
