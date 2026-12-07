import{R as r}from"./iframe-BYUfLjyj.js";import{R as c}from"./zIndexSlice-DHUcW_0z.js";import{C as d}from"./ComposedChart-aOT2h0kh.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-30PTt7m4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLpVehjd.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CTW9FCWn.js";import"./index-BkCJFHPz.js";import"./index-C-yXQy62.js";import"./RechartsWrapper-z_y-i9Pw.js";import"./axisSelectors-DdUPMYju.js";import"./polarAxisSelectors-C4OGkbm_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BJIVmE5T.js";import"./index-LpMmYhHB.js";import"./index-rV_ke-HA.js";import"./renderedTicksSlice-CsQ0kVd-.js";import"./index-BI3cGBnK.js";import"./fillDefinitions-B_honxpH.js";import"./CartesianChart-DTytTUQb.js";import"./chartDataContext-iBSGJXlN.js";import"./CategoricalChart-BljC2ufw.js";import"./getRadiusAndStrokeWidthFromDot-Be68CDte.js";import"./Layer-BPXormFX.js";import"./dataEntryStyles-Drv34zzT.js";import"./Label-NNVlpoJR.js";import"./Text-CSeuahba.js";import"./ZIndexLayer-CvItCfrE.js";import"./ActivePoints-DGV42ruu.js";import"./Dot-CbRs47BR.js";import"./types-h3-36z1l.js";import"./activeStyles-D9OlQ61l.js";import"./useAnimationId-D2UAMXXJ.js";import"./Symbols-AtdqkDXX.js";import"./symbol-BXoSTjhG.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DjtqkGQ0.js";import"./ActiveShapeUtils-76HuZeFc.js";import"./Curve-B7MOpXYA.js";import"./step-CgVatbTV.js";import"./useZoomAwareAnimation-BvzuNGgF.js";import"./useEffectiveDataKey-BF4Mp5PQ.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
