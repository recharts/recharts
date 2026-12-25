import{R as t}from"./iframe-DNVIKvRV.js";import{R as p}from"./zIndexSlice-EGKKax6F.js";import{C as m}from"./ComposedChart-DR-JLFVR.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-VfcjWNSW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLKDVvrg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dbb46TLp.js";import"./index-BUiZeIds.js";import"./index-D1YPJHEp.js";import"./RechartsWrapper-CrOf8K3F.js";import"./axisSelectors-DY9OCNGL.js";import"./polarAxisSelectors-CJlVdb_3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-COHWr3iQ.js";import"./index-DX4PbeDL.js";import"./renderedTicksSlice-DbVQCepV.js";import"./index-Cz5wHV_f.js";import"./fillDefinitions-DkIBoTBk.js";import"./CartesianChart-BFkG_t-n.js";import"./chartDataContext-Bebyjb2Y.js";import"./CategoricalChart-eTscwbQm.js";import"./once-Cymp7K-m.js";import"./Layer-R6JCKlsr.js";import"./dataEntryStyles-C_mWPzfY.js";import"./Label-Dd8TjELc.js";import"./Text-ImmwMpcx.js";import"./ZIndexLayer-Akpva6c8.js";import"./ActivePoints-DS0uORpL.js";import"./Dot-CHEBHaqF.js";import"./types-BJ1EmATB.js";import"./Symbols-BOVOTdY_.js";import"./symbol-C8bgm2wu.js";import"./path-BBMZd4YL.js";import"./activeStyles-BQO_M73m.js";import"./useAnimationId-DXkSVqdj.js";import"./SetGraphicalItem-CPcgKfVN.js";import"./useIsDotOffScreen-GydvIMPV.js";import"./ActiveShapeUtils-BNzq39we.js";import"./Curve-CH8hJ7Xe.js";import"./step-CqJ3eBrJ.js";import"./useEffectiveDataKey-CoFjAcli.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
