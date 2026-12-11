import{r as p,R as t}from"./iframe-BM7weDHo.js";import{L as m}from"./LineChart-W45OCM2c.js";import{R as s}from"./zIndexSlice-D1FBxgv-.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DcoN7pnK.js";import{X as d}from"./XAxis-C-ExQ1Wv.js";import{Y as y}from"./YAxis-IO6Nzp4C.js";import{L as u}from"./Legend-cX1dJwFe.js";import{L as h}from"./Line-Bh37lvE1.js";import{T as g}from"./Tooltip-C5hJ8f9e.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-dRVjp4Gh.js";import"./resolveDefaultProps-DgEHPig9.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DyQKVVRg.js";import"./redux-toolkit.esm-Dc8_Cras.js";import"./index-iE6QB-Kl.js";import"./index-Ct1JNB_A.js";import"./polarAxisSelectors-B82vuvR8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BV3rb3Ie.js";import"./index-OT8niHCP.js";import"./renderedTicksSlice-BWFRjKn-.js";import"./index-BglS5sx6.js";import"./fillDefinitions-SjiVHOJ3.js";import"./CartesianChart-Cf2fOKNh.js";import"./chartDataContext-Cpx_pVvf.js";import"./CategoricalChart-DeDf4oEQ.js";import"./CartesianAxis-CRxgDbos.js";import"./tags-1ets24TJ.js";import"./Layer-SwOfpa2j.js";import"./Text-DOnwSn6b.js";import"./ZIndexLayer-k2fyCudG.js";import"./Label-CSS3b677.js";import"./types-0SxcE29h.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-B0gCESyj.js";import"./symbol-GyXTtW4R.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-B-OsD1AF.js";import"./Curve-CkppEGg3.js";import"./step-CMEBagM9.js";import"./useAnimationId-CNCF7V8J.js";import"./dataEntryStyles-C0T4Q9jC.js";import"./ActivePoints-fBcp0A9q.js";import"./Dot-B-H3YTth.js";import"./activeStyles-CHr3ul7_.js";import"./ErrorBarContext-AVCmo4LK.js";import"./SetGraphicalItem-CU6KGWXI.js";import"./ActiveShapeUtils-CNZp0s79.js";import"./useEffectiveDataKey-RtPU85lU.js";import"./Cross-BWf1-ERd.js";import"./Rectangle-CeR7POMQ.js";import"./util-Dxo8gN5i.js";import"./Sector-BG_Kf1OT.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
