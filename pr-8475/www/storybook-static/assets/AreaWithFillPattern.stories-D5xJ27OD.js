import{R as t}from"./iframe-C-rkHSNG.js";import{R as p}from"./zIndexSlice-C0uhX5X3.js";import{C as m}from"./ComposedChart-BgVG8jh4.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-Cr7g7AfW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-pRXkyr8-.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DdlZuRlH.js";import"./index-B_ciz8ca.js";import"./index-DDvfF1eZ.js";import"./RechartsWrapper-IfbJs7ei.js";import"./axisSelectors-D_M7O9nA.js";import"./polarAxisSelectors-wQ4sXOrN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DJGtw0c3.js";import"./index-Dz8kH4L6.js";import"./index-4HzP58Yk.js";import"./renderedTicksSlice-C7vb8IB5.js";import"./index-D-7-FjpG.js";import"./fillDefinitions-CmzII_yn.js";import"./CartesianChart-CoBRLJ9N.js";import"./chartDataContext-BxWoZgLL.js";import"./CategoricalChart-CsQSlAS_.js";import"./getRadiusAndStrokeWidthFromDot-CvmI36zY.js";import"./Layer-DTGZxjrM.js";import"./dataEntryStyles-CnhXm-Tk.js";import"./Label-D_1pfrMh.js";import"./Text-BvbeztGN.js";import"./ZIndexLayer-BmB6a_lv.js";import"./ActivePoints-BFlL5srP.js";import"./Dot-CiJmC0NG.js";import"./types-BVLh6r84.js";import"./activeStyles-BHE4nD3d.js";import"./useAnimationId-DJmYVfYg.js";import"./Symbols-DfVHXw67.js";import"./symbol-paEqajQH.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Dmt0vMo-.js";import"./ActiveShapeUtils-DQSFEHz7.js";import"./Curve-CiECqlKB.js";import"./step-BXknQvVS.js";import"./useZoomAwareAnimation-CQM63W_5.js";import"./useEffectiveDataKey-CKBwE42x.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <defs>
            <pattern id="left" width="12" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="4" fill="#8884d8" />
            </pattern>
            <pattern id="right" width="8" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="4" height="4" fill="#82ca9d" />
            </pattern>
          </defs>
          <Area type="monotone" dataKey="x" stroke="#8884d8" fillOpacity={1} fill="url(#left)" />
          <Area type="monotone" dataKey="y" stroke="#82ca9d" fillOpacity={1} fill="url(#right)" />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,rt as __namedExportsOrder,et as default};
