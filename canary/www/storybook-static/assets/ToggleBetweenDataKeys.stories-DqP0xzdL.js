import{r as p,R as t}from"./iframe-LJm_XL5x.js";import{L as m}from"./LineChart-CGSp1VsG.js";import{R as s}from"./zIndexSlice-6rLKyanl.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CAJ6gmcv.js";import{X as d}from"./XAxis-D_RxHks4.js";import{Y as y}from"./YAxis-DZPmYaaK.js";import{L as u}from"./Legend-D1xKaqka.js";import{L as h}from"./Line-DI5_kghU.js";import{T as g}from"./Tooltip-Ct-D-ABt.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-NRLibnW_.js";import"./resolveDefaultProps-Ca4pVK7J.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BS-XHQ3q.js";import"./redux-toolkit.esm-CkMArQBO.js";import"./index-Dye4ps4i.js";import"./index-78ZqCwxm.js";import"./polarAxisSelectors-RiOZSGh0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-6M-Wf7MQ.js";import"./index-C7gxXl5e.js";import"./renderedTicksSlice-CQ346f-M.js";import"./index-DPl4MXck.js";import"./fillDefinitions-B3dkZxs5.js";import"./CartesianChart-BzTHTi0N.js";import"./chartDataContext-Bdn8FCFQ.js";import"./CategoricalChart-BQ_tS3Bp.js";import"./CartesianAxis-9nOCHKVh.js";import"./tags-1ets24TJ.js";import"./Layer-CDI8KSGp.js";import"./Text-CjgnWT2l.js";import"./ZIndexLayer-B7D9Ohhg.js";import"./Label-RWzVirRW.js";import"./types-D7w6TygR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CKf5cCf5.js";import"./symbol-CCupY1QW.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-DtVWIprs.js";import"./Curve-CZ7gvxYc.js";import"./step-DzcC7qAj.js";import"./useAnimationId-CogZaPwI.js";import"./dataEntryStyles-sLMHSwFd.js";import"./ActivePoints-CJVSbOUu.js";import"./Dot-2o6NG4JT.js";import"./activeStyles-BPUmxxEl.js";import"./ErrorBarContext-Bg-KNBEr.js";import"./SetGraphicalItem-ChCFU5uJ.js";import"./ActiveShapeUtils-CvjVjMX5.js";import"./useEffectiveDataKey-rPNB9WhR.js";import"./Cross-JcOZGm_r.js";import"./Rectangle-c06MnXFA.js";import"./util-Dxo8gN5i.js";import"./Sector-BkntExYD.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};
