import{r as p,R as t}from"./iframe-BYUfLjyj.js";import{L as n}from"./LineChart-od-D4WOX.js";import{R as s}from"./zIndexSlice-DHUcW_0z.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D_cLA4r-.js";import{X as d}from"./XAxis-DdsgX-yN.js";import{Y as y}from"./YAxis-CtaOS6vh.js";import{L as u}from"./Legend-Fax4Y27d.js";import{L as h}from"./Line-GHlKhskC.js";import{T as g}from"./Tooltip-CFcZ5Emd.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-z_y-i9Pw.js";import"./resolveDefaultProps-CLpVehjd.js";import"./get-cmkoey9f.js";import"./axisSelectors-DdUPMYju.js";import"./redux-toolkit.esm-CTW9FCWn.js";import"./index-BkCJFHPz.js";import"./index-C-yXQy62.js";import"./polarAxisSelectors-C4OGkbm_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BJIVmE5T.js";import"./index-LpMmYhHB.js";import"./index-rV_ke-HA.js";import"./renderedTicksSlice-CsQ0kVd-.js";import"./index-BI3cGBnK.js";import"./fillDefinitions-B_honxpH.js";import"./CartesianChart-DTytTUQb.js";import"./chartDataContext-iBSGJXlN.js";import"./CategoricalChart-BljC2ufw.js";import"./CartesianAxis-D9iC_vBI.js";import"./Layer-BPXormFX.js";import"./Text-CSeuahba.js";import"./ZIndexLayer-CvItCfrE.js";import"./Label-NNVlpoJR.js";import"./types-h3-36z1l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-AtdqkDXX.js";import"./symbol-BXoSTjhG.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CBNXSx_Q.js";import"./uniqBy-C37Ll_6r.js";import"./iteratee-DRqNqpl1.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Be68CDte.js";import"./Curve-B7MOpXYA.js";import"./step-CgVatbTV.js";import"./useZoomAwareAnimation-BvzuNGgF.js";import"./dataEntryStyles-Drv34zzT.js";import"./ActivePoints-DGV42ruu.js";import"./Dot-CbRs47BR.js";import"./activeStyles-D9OlQ61l.js";import"./useAnimationId-D2UAMXXJ.js";import"./ErrorBarContext-B_Jlz-d2.js";import"./SetGraphicalItem-DjtqkGQ0.js";import"./ActiveShapeUtils-76HuZeFc.js";import"./useEffectiveDataKey-BF4Mp5PQ.js";import"./Cross-Ddg053wP.js";import"./Rectangle-XU2ToEtv.js";import"./util-Dxo8gN5i.js";import"./Sector-BNmDDU3p.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};
