import{R as t}from"./iframe-CVP-6tjf.js";import{R as p}from"./zIndexSlice-C-FtamHp.js";import{C as m}from"./ComposedChart-CNb4Zm_c.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DDcAo5vg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-9H8fo_Vr.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CSznr2Ua.js";import"./index-DmtiJJeX.js";import"./index-Bk2-HCqo.js";import"./RechartsWrapper-7d20l7gF.js";import"./axisSelectors-DkZeqBTp.js";import"./polarAxisSelectors-Db-tsPAa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BCBcUY_9.js";import"./index-CuAou5di.js";import"./index-DZQiVcoK.js";import"./renderedTicksSlice-BPtrZhZ0.js";import"./index-WbrQeOGs.js";import"./fillDefinitions-BTkoRvsO.js";import"./CartesianChart-dRmvHJt2.js";import"./chartDataContext-CH-0DVgG.js";import"./CategoricalChart-xNRKppkz.js";import"./getRadiusAndStrokeWidthFromDot-B-RwqAcD.js";import"./Layer-Bfe63ujy.js";import"./dataEntryStyles-D1P6y-JJ.js";import"./Label-Cl_sKhZn.js";import"./Text-CqwDzQI1.js";import"./ZIndexLayer-BDRsBXxF.js";import"./ActivePoints-3GFqFu2l.js";import"./Dot-CAuVt_Em.js";import"./types-CH2cDhZe.js";import"./activeStyles-GtDn1h_z.js";import"./useAnimationId-D5Z6cxAZ.js";import"./Symbols-CZcvKRI2.js";import"./symbol-DUsJsR-F.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CZc-2uZH.js";import"./ActiveShapeUtils-DdfwM2Sz.js";import"./Curve-Dj0WQ3UG.js";import"./step-iah7Gjjl.js";import"./useZoomAwareAnimation-Dwsc4pPC.js";import"./useEffectiveDataKey-CJwqBpWL.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
