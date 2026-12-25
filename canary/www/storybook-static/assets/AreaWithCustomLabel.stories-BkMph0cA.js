import{R as r}from"./iframe-N76OpCzS.js";import{R as c}from"./zIndexSlice-Tqcj6VRM.js";import{C as d}from"./ComposedChart-DlJhkuls.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BFBxpmrQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-TV38mx.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-S2mOCsif.js";import"./index-BpnJinDB.js";import"./index-DHqb46_r.js";import"./RechartsWrapper-Bd3Bt8nR.js";import"./axisSelectors-uVG132wl.js";import"./polarAxisSelectors-DqVKchIX.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-T0f1NrTp.js";import"./index-DClHje7h.js";import"./renderedTicksSlice-WQMkNgRN.js";import"./index-BlnsenxF.js";import"./fillDefinitions-y1gn1Kyh.js";import"./CartesianChart-Na3e3JoN.js";import"./chartDataContext-CJM_YnMl.js";import"./CategoricalChart-B4QjSdfZ.js";import"./useIsDotOffScreen-CYONnoex.js";import"./dataEntryStyles-BPsjQE1P.js";import"./Label-BF1dmjYX.js";import"./Text-CPcRzTh3.js";import"./ZIndexLayer-DM2-OSYd.js";import"./Layer-C0LhKnCT.js";import"./ActivePoints-XKuPSdUP.js";import"./Dot-Hxt6Qm55.js";import"./types-CHt__MfM.js";import"./Symbols-BRRaucCm.js";import"./symbol-D04VEcPT.js";import"./path-BBMZd4YL.js";import"./activeStyles-BMQChZ5z.js";import"./useAnimationId-BtZurouq.js";import"./SetGraphicalItem-DGR-V1_x.js";import"./ActiveShapeUtils-Bu-pQQ1o.js";import"./Curve-DPaUUi-P.js";import"./step-X-4YaLi9.js";import"./useEffectiveDataKey-DJQ0lHWg.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,mt as __namedExportsOrder,at as default};
