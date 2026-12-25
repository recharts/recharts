import{R as r}from"./iframe-DNVIKvRV.js";import{R as c}from"./zIndexSlice-EGKKax6F.js";import{C as d}from"./ComposedChart-DR-JLFVR.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-VfcjWNSW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLKDVvrg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dbb46TLp.js";import"./index-BUiZeIds.js";import"./index-D1YPJHEp.js";import"./RechartsWrapper-CrOf8K3F.js";import"./axisSelectors-DY9OCNGL.js";import"./polarAxisSelectors-CJlVdb_3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-COHWr3iQ.js";import"./index-DX4PbeDL.js";import"./renderedTicksSlice-DbVQCepV.js";import"./index-Cz5wHV_f.js";import"./fillDefinitions-DkIBoTBk.js";import"./CartesianChart-BFkG_t-n.js";import"./chartDataContext-Bebyjb2Y.js";import"./CategoricalChart-eTscwbQm.js";import"./once-Cymp7K-m.js";import"./Layer-R6JCKlsr.js";import"./dataEntryStyles-C_mWPzfY.js";import"./Label-Dd8TjELc.js";import"./Text-ImmwMpcx.js";import"./ZIndexLayer-Akpva6c8.js";import"./ActivePoints-DS0uORpL.js";import"./Dot-CHEBHaqF.js";import"./types-BJ1EmATB.js";import"./Symbols-BOVOTdY_.js";import"./symbol-C8bgm2wu.js";import"./path-BBMZd4YL.js";import"./activeStyles-BQO_M73m.js";import"./useAnimationId-DXkSVqdj.js";import"./SetGraphicalItem-CPcgKfVN.js";import"./useIsDotOffScreen-GydvIMPV.js";import"./ActiveShapeUtils-BNzq39we.js";import"./Curve-CH8hJ7Xe.js";import"./step-CqJ3eBrJ.js";import"./useEffectiveDataKey-CoFjAcli.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
