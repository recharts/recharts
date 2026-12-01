import{R as t}from"./iframe-BVZQhDQb.js";import{R as p}from"./zIndexSlice-CvPFV0rE.js";import{C as m}from"./ComposedChart-_MlffmOe.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-OV1uXfoS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BIMNI2eS.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-G7AA5-HZ.js";import"./index-Z6N3ZeQa.js";import"./index-fpB_VrVG.js";import"./RechartsWrapper-ChWnDyRW.js";import"./axisSelectors-C4CRZ3K2.js";import"./polarAxisSelectors-CFBvK-jd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DoHiRESg.js";import"./index-D3f-t57o.js";import"./index-CQCfwvvM.js";import"./renderedTicksSlice-CiDT9x5W.js";import"./index-Dzg4iVTy.js";import"./fillDefinitions-BqkedMrU.js";import"./CartesianChart-Cn2kve4d.js";import"./chartDataContext-Cb6rHOKi.js";import"./CategoricalChart-BvORztFy.js";import"./getRadiusAndStrokeWidthFromDot-CfgS4t_-.js";import"./Layer-BGZuzTlK.js";import"./dataEntryStyles-DR0xnuIu.js";import"./Label-DGHJNstg.js";import"./Text-us7rHdD6.js";import"./ZIndexLayer-Cuw0A80Z.js";import"./ActivePoints-DKniYuU2.js";import"./Dot-sgUC6VHk.js";import"./types-BvnuYHtS.js";import"./activeStyles-1Veyb6Gh.js";import"./useAnimationId-BDIrplxq.js";import"./Symbols-DLHLz281.js";import"./symbol-CnPuIh6W.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-D9-QUsd-.js";import"./ActiveShapeUtils-U11X9-O8.js";import"./Curve-D2zvLt-9.js";import"./step-B09WOZ3Q.js";import"./useZoomAwareAnimation-1kPjf9aD.js";import"./useEffectiveDataKey-CSWAQicP.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
