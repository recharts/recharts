import{R as t}from"./iframe-CvifQDQa.js";import{R as p}from"./zIndexSlice-74eU9NoM.js";import{C as m}from"./ComposedChart-B05SXfSm.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CaKOMyse.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DvPHE4d3.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-E3yut_6-.js";import"./index-CMpQ1vlw.js";import"./index-CrPCct7N.js";import"./RechartsWrapper-BsWbf1kN.js";import"./axisSelectors-DIsV9_Vo.js";import"./polarAxisSelectors-sRSZFFXk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dp9n7DnG.js";import"./index-CB9zcqbk.js";import"./renderedTicksSlice-BfJFkb10.js";import"./index-BaZE-q13.js";import"./fillDefinitions-DYDI8_8a.js";import"./CartesianChart-BS1sWc5K.js";import"./chartDataContext-D61CwNQ4.js";import"./CategoricalChart-nDgxYejw.js";import"./getRadiusAndStrokeWidthFromDot-DOR7qPOM.js";import"./Layer-C6rakRxB.js";import"./dataEntryStyles-CxuIHReC.js";import"./Label-BF_MPhc4.js";import"./Text-g59fmG5K.js";import"./ZIndexLayer-B5w1Wv10.js";import"./ActivePoints-K1d_AK54.js";import"./Dot-DAQ6mSBh.js";import"./types-BDNY6RKp.js";import"./activeStyles-DGNWfWbg.js";import"./useAnimationId-BBxDrCxb.js";import"./Symbols-CulKfJwl.js";import"./symbol-DmU1Aifd.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DAg0iXRd.js";import"./ActiveShapeUtils-CloLlVOZ.js";import"./Curve-BEPOSM9I.js";import"./step-CebboFBM.js";import"./useZoomAwareAnimation-wbIrS5Yx.js";import"./useEffectiveDataKey-Bgmku48_.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
