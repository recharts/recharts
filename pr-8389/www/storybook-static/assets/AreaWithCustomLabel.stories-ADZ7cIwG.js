import{R as r}from"./iframe-BfzIQHGG.js";import{R as c}from"./zIndexSlice-GBpCxI1D.js";import{C as d}from"./ComposedChart-DksB9m3M.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-1w5gHinj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-yOaJrwjR.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DY1eJaNR.js";import"./index-BGr50Yd8.js";import"./index-CNjAtr_T.js";import"./RechartsWrapper-B95_nW0E.js";import"./axisSelectors-BGFsVo4l.js";import"./polarAxisSelectors-fjTHClRI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CBLH7H9-.js";import"./index-CfotpF01.js";import"./index-C3rW0vIU.js";import"./renderedTicksSlice-DwhNS_Wp.js";import"./index-Dt7RoKV6.js";import"./fillDefinitions-t1v2mkly.js";import"./CartesianChart-C5GeVw46.js";import"./chartDataContext-C37yUBDb.js";import"./CategoricalChart-Cs6j6uEK.js";import"./getRadiusAndStrokeWidthFromDot-BVvIVXkJ.js";import"./Layer-CVKMKJCN.js";import"./dataEntryStyles-CF4l4UwA.js";import"./Label-OfKf3V_n.js";import"./Text-17QF-C_w.js";import"./ZIndexLayer-ZqO_EFEX.js";import"./ActivePoints-D-yIrspl.js";import"./Dot-Zqf0qj73.js";import"./types-DxKs4Dli.js";import"./activeStyles-B2bcr51b.js";import"./useAnimationId-o4ZF7h-e.js";import"./Symbols-DDETMCdN.js";import"./symbol-DIRolr_G.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CbC-_YXZ.js";import"./ActiveShapeUtils-DnmSEhB_.js";import"./Curve-BM8VgfVw.js";import"./step-4z-QjKKS.js";import"./useZoomAwareAnimation-B0PGl5cm.js";import"./useEffectiveDataKey-BoHjZXlv.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
