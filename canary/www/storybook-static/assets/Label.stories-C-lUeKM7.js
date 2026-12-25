import{R as e}from"./iframe-CnoVd_8e.js";import{g as c}from"./utils-ePvtT4un.js";import{L as n}from"./Label-POoquyfE.js";import{R as h}from"./zIndexSlice-Zsyf6swR.js";import{L as g}from"./LineChart-DK62HQlI.js";import{p as u}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-Bng92OLr.js";import{L as y}from"./Line-CJdCGILq.js";import{Y as b}from"./YAxis-jpFlTFqg.js";import{X as w}from"./XAxis-CY_C3YBd.js";import{R as x}from"./RadarChart-iUWsXC0y.js";import{R as v}from"./Radar-C8Vn1PpQ.js";import{P as k}from"./PolarGrid-Xd3TOU9P.js";import{P as R}from"./PolarAngleAxis-BMtfzdyf.js";import{P as T}from"./PolarRadiusAxis-CEMkvFI2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C7nEj3Xv.js";import"./get-DkFe6FfX.js";import"./Text-D50O3KIC.js";import"./ZIndexLayer-XYclabAE.js";import"./index-CAxsfznq.js";import"./index-B0TanY0E.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CQRc8i_v.js";import"./redux-toolkit.esm-DAu7biLL.js";import"./RechartsWrapper-CrBt6PjW.js";import"./axisSelectors-DGvmxJ2s.js";import"./diverging-DjXyNMUD.js";import"./index-CnsImnS_.js";import"./index-JhRc-Dut.js";import"./renderedTicksSlice-mGaxcpmH.js";import"./index-CHGYsvNW.js";import"./fillDefinitions-CEDcx9Jm.js";import"./CartesianChart-CeYrP8L5.js";import"./chartDataContext-DGDwMPv6.js";import"./CategoricalChart-BY9KjObd.js";import"./CartesianAxis-u5isw9DY.js";import"./tags-1ets24TJ.js";import"./Layer-CqI3KvzE.js";import"./types-BgHvzLmR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CwToZ1LO.js";import"./step-BSTon0M6.js";import"./path-BBMZd4YL.js";import"./useAnimationId-3kdzpKml.js";import"./dataEntryStyles-Oq3eRI_q.js";import"./ActivePoints-B72EnQq9.js";import"./Dot-BXU5_du2.js";import"./Symbols-ytnZ4V5N.js";import"./symbol-BuqHi4oJ.js";import"./activeStyles-BesdWYZG.js";import"./ErrorBarContext-B66qZHVD.js";import"./SetGraphicalItem-BjgLSmkp.js";import"./useIsDotOffScreen-C4pT0uZB.js";import"./ActiveShapeUtils-DJOdCboD.js";import"./useEffectiveDataKey-G4F1w6ib.js";import"./PolarChart-Cy7tERzu.js";import"./Polygon-Di8dBZAy.js";import"./polarScaleSelectors-AHk0bZ_m.js";import"./polarSelectors-DhVRLhfx.js";import"./maxBy-BcPJry0p.js";const o={angle:{description:`Text rotation angle in degrees.
Positive values rotate clockwise, negative values rotate counterclockwise.`,control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"0"}},defaultValue:0},background:{description:"Draws a background behind the label, for example to keep it readable on top of a filled shape.\n\n- `true` draws the background with the styles from the theme's `label.background`.\n  If neither sets a `fill`, the fill is the `pageBackground` color from the theme, or white when no theme is set.\n- An object accepts SVG `<rect>` attributes such as `fill`, `stroke` and `rx`, and a `padding`.\n  It is merged over the theme styles key by key.\n- `false` draws no background, even if the theme turns backgrounds on.\n- `undefined` uses the theme's `label.background`, and draws no background without a theme.\n\nThe background is sized from the rendered text and follows curved label paths.\nIt is not drawn for custom `content`.\n\nIn a chart, the rectangle renders in a zIndex layer below the label,\nso overlapping labels never cover each other's text.",table:{type:{summary:"TextBackgroundProps | false | true"},category:"General"}},children:{description:"The value of label can be set as children or as the `value` prop",table:{type:{summary:"ReactNode"},category:"General"}},className:{control:{type:"text"},table:{type:{summary:"string"},category:"Style"}},content:{description:"If set a React element, the option is the custom React element of rendering label.\nUse an SVG element or component, such as `<text>` or `<g>`.\nHTML elements such as `<div>` are not valid inside the chart SVG and may trigger React DOM warnings.\nTo render HTML, wrap it in an SVG `<foreignObject>` with a `width` and a `height`.\nThe wrapper's `x` and `y` place its top-left corner. To center a 100-by-50 wrapper\nat `(x, y)`, place it at `(x - 50, y - 25)`.\n\nPass `x` and `y` to `<Label>` to position a custom element, or return a wrapper\nfrom a `content` function to set its size and position directly.\nFor a `<LabelList>` inside a `<Bar>`, the function receives the bar's `x` and `y` by default.\nUse `viewBox` to find a different position, such as the center of the bar.",table:{type:{summary:"Function | ReactNode"},category:"General"}},formatter:{description:`Function to customize how content is serialized before rendering.

This should return a renderable text - something that the {@link Text} component can render.
Typically, a string or number.
Custom components are not supported here - use the \`content\` prop instead.`,table:{type:{summary:"Function"},category:"General"}},halo:{description:"Draws an outline around the letters of the label, as a lighter alternative to `background`.\n\n- `true` draws the halo with default styles.\n  The stroke is the `pageBackground` color from the theme, or white when no theme is set.\n- An object accepts `stroke`, `strokeWidth`, `strokeOpacity` and `strokeLinejoin` to set them explicitly.\n- `false` or `undefined` draws no halo.\n\nUnlike `background`, a halo needs no measurement, works during server-side rendering, and works for\nlabels that follow a curved path (`insideStart`, `insideEnd` and `end` in polar charts).",table:{type:{summary:"TextHaloProps | false | true"},category:"General"}},id:{description:"Unique identifier of this component.\nUsed as an HTML attribute `id`.",control:{type:"text"},table:{type:{summary:"string"},category:"General"}},index:{control:{type:"number"},table:{type:{summary:"number"},category:"General"}},labelRef:{table:{type:{summary:"React.RefObject<SVGTextElement> | null"},category:"General"}},offset:{description:'The offset to the specified "position". Direction of the offset depends on the position.',table:{type:{summary:"number | string"},category:"General",defaultValue:{summary:"5"}},defaultValue:5},parentViewBox:{table:{type:{summary:"Required<CartesianViewBox> | Required<PolarViewBox>"},category:"General"}},position:{description:"The position of label relative to the view box.",table:{type:{summary:'"bottom" | "center" | "centerBottom" | "centerTop" | "end" | "inside" | "insideBottom" | "insideBottomLeft" | "insideBottomRight" | "insideEnd" | "insideLeft" | "insideRight" | "insideStart" | "insideTop" | "insideTopLeft" | "insideTopRight" | "left" | "middle" | "outside" | "right" | "top" | { x?: string | number | undefined; y?: string | number | undefined; }'},category:"General",defaultValue:{summary:"middle"}},defaultValue:"middle"},textBreakAll:{control:{type:"boolean"},table:{type:{summary:"boolean"},category:"General",defaultValue:{summary:"false"}},defaultValue:!1},value:{description:"The value of label can be set as children or as the `value` prop",table:{type:{summary:"false | null | number | string | true"},category:"General"}},viewBox:{description:`The box of viewing area. Used for positioning.
If undefined, viewBox will be calculated based on surrounding context.`,table:{type:{summary:"Required<CartesianViewBox> | Required<PolarViewBox>"},category:"General"}},zIndex:{description:`Z-Index of this component and its children. The higher the value,
the more on top it will be rendered.
Components with higher zIndex will appear in front of components with lower zIndex.
If undefined or 0, the content is rendered in the default layer without portals.`,control:{type:"number"},table:{type:{summary:"number"},category:"General",defaultValue:{summary:"2000"}},defaultValue:2e3}},Ie={argTypes:o,component:n},r={name:"CartesianPositions",render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:u,margin:{top:100,bottom:100,left:100,right:100}},e.createElement(f,null),e.createElement(y,{type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(b,{tick:!1}),e.createElement(w,{dataKey:"name",tick:!1}),e.createElement(n,{value:`Position: ${t.position}`,...t}))),args:{...c(o),position:"center"}},a={render:t=>e.createElement(x,{width:800,height:800,data:u,margin:{top:30,bottom:30,left:100,right:100}},e.createElement(v,{type:"monotone",dataKey:"uv",fill:"rgba(0, 200, 200, 0.2)"}),e.createElement(k,null),e.createElement(R,{dataKey:"name"}),e.createElement(T,{tick:!1}),e.createElement(n,{value:`Position: ${t.position}`,...t})),args:{...c(o),position:"center"}},Se=["API","PolarPositions"];var i,s,l;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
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
}`,...(p=(d=a.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};export{r as API,a as PolarPositions,Se as __namedExportsOrder,Ie as default};
