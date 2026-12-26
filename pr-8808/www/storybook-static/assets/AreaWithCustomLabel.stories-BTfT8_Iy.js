import{R as r}from"./iframe-DUD-uB4O.js";import{R as c}from"./zIndexSlice-By1U0qNX.js";import{C as d}from"./ComposedChart-428HMojz.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-D9zBmHcQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CSszjBQZ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DZ-s9V6q.js";import"./index-BMPecP8L.js";import"./index-CvG4uDLh.js";import"./RechartsWrapper-CiLq18nN.js";import"./axisSelectors-BpgwLVQE.js";import"./polarAxisSelectors-DYJj_nYh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CbeJenP9.js";import"./index-DuQ01_ZY.js";import"./renderedTicksSlice-BXKCsoSc.js";import"./index-B5EPGDhz.js";import"./fillDefinitions-ysmdhbhN.js";import"./CartesianChart-Byikr6fL.js";import"./chartDataContext-CEKGOiEV.js";import"./CategoricalChart-CGSd-NC4.js";import"./once-Cymp7K-m.js";import"./Layer-CWfq21fP.js";import"./dataEntryStyles-M1Tct6J-.js";import"./Label-BuVy4LTn.js";import"./Text-Bfo8HTIY.js";import"./ZIndexLayer-BRpB44xV.js";import"./ActivePoints-BuiTfv2i.js";import"./Dot-D1oU2GcF.js";import"./types-D3_8juNB.js";import"./Symbols-iQXRs5sJ.js";import"./symbol-CccxRP7F.js";import"./path-BBMZd4YL.js";import"./activeStyles-B16YkE4u.js";import"./useAnimationId-Cbyy9OHS.js";import"./SetGraphicalItem-CdLfU8aC.js";import"./useIsDotOffScreen-B-u5MpPb.js";import"./ActiveShapeUtils-DRoOc_bH.js";import"./Curve-lJWL0DdD.js";import"./step-B05I229E.js";import"./useEffectiveDataKey-CHB_Z3PO.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,pt as __namedExportsOrder,at as default};
