import{R as r}from"./iframe-BXl_81OY.js";import{R as c}from"./zIndexSlice-Ce6ZxjCv.js";import{C as d}from"./ComposedChart-aGxFG1DN.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DQ4AWboj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B72ogqoE.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Bq4_LG-o.js";import"./index-j2LVoBD-.js";import"./index-lX-TpieS.js";import"./RechartsWrapper-BhSb2_6r.js";import"./axisSelectors-0kKFzIda.js";import"./polarAxisSelectors-DZNyqU6p.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B2dCNPt6.js";import"./index-CQsr-j4F.js";import"./index-CxFVHvzb.js";import"./renderedTicksSlice-k_cSE0Zx.js";import"./index-Bxvi2pkw.js";import"./fillDefinitions-BChsH9dj.js";import"./CartesianChart-CgaqYGi2.js";import"./chartDataContext-BZPnLicn.js";import"./CategoricalChart-cEFlTf56.js";import"./getRadiusAndStrokeWidthFromDot-NpuwKqq5.js";import"./Layer-DDVCUvU7.js";import"./dataEntryStyles-B7bP0NMT.js";import"./Label-Cxl8YhV9.js";import"./Text-C-_IW7r9.js";import"./ZIndexLayer-Dqgp35Oc.js";import"./ActivePoints-Bav6SQeB.js";import"./Dot-CFrlpu_P.js";import"./types-Bu8gRljY.js";import"./activeStyles-CjNfNMRt.js";import"./useAnimationId-BDdxgv_1.js";import"./Symbols-CmJa7GDo.js";import"./symbol-MZRFSfNf.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-C5UVEAZG.js";import"./ActiveShapeUtils-B402cA10.js";import"./Curve-FYdRVvx6.js";import"./step-BMGV6p97.js";import"./useZoomAwareAnimation-BRIfRnzt.js";import"./useEffectiveDataKey-Dl719bV2.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
