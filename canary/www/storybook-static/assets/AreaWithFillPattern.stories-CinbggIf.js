import{R as t}from"./iframe-E7CPHPzi.js";import{R as p}from"./zIndexSlice-D33mr6wa.js";import{C as m}from"./ComposedChart-CG7IGXQ9.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-ImSIOhLB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BY-4rdQu.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BsKrRe0Y.js";import"./index-Mc2R2vQ0.js";import"./index-eSHdMtDd.js";import"./RechartsWrapper-BfPIHLsp.js";import"./axisSelectors-kh6NpiQf.js";import"./polarAxisSelectors-ba8MXh5w.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B00-9rTI.js";import"./index-Ersdtiir.js";import"./index-DaT_dwJ0.js";import"./renderedTicksSlice-BN7yMAMp.js";import"./index-C8AzqKgz.js";import"./fillDefinitions-CySmHl0X.js";import"./CartesianChart-CmJms_m0.js";import"./chartDataContext-DJQsZZKn.js";import"./CategoricalChart-g-v2f5xc.js";import"./getRadiusAndStrokeWidthFromDot-Du4RR4LM.js";import"./Layer-DRsF9OJ4.js";import"./dataEntryStyles-Bks_dNSd.js";import"./Label-I0u_bH3p.js";import"./Text-CQn60lMg.js";import"./ZIndexLayer-B_A6_mzS.js";import"./ActivePoints-AMdvzbFA.js";import"./Dot-sGn3uIcA.js";import"./types-Bh_xuzQz.js";import"./activeStyles-CqqOrfUT.js";import"./useAnimationId-Cd8whVDW.js";import"./Symbols-BoHi-78h.js";import"./symbol-Dj-f3OIN.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-vhEhcK7R.js";import"./ActiveShapeUtils-DpnAluFx.js";import"./Curve-CMAibyOv.js";import"./step-CFTWbcat.js";import"./useZoomAwareAnimation-Dl6s3NgS.js";import"./useEffectiveDataKey-Bz9DT4DO.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
