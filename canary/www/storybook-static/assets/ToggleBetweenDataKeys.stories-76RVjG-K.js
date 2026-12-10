import{r as p,R as t}from"./iframe-BQuQf-_C.js";import{L as m}from"./LineChart-CoDf8_Dr.js";import{R as s}from"./zIndexSlice-ChFLwOWW.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CH9J5oJY.js";import{X as d}from"./XAxis-TXrzrFHX.js";import{Y as y}from"./YAxis-sbX1BeZL.js";import{L as u}from"./Legend-Cq079Jej.js";import{L as h}from"./Line-3Xtv_cAW.js";import{T as g}from"./Tooltip-LJTpUJFX.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CkWuNeSQ.js";import"./resolveDefaultProps-CD9cqm4f.js";import"./get-DkFe6FfX.js";import"./axisSelectors-dt6vU28N.js";import"./redux-toolkit.esm-D-dIouTB.js";import"./index-BBuamjEv.js";import"./index-B3AqEf65.js";import"./polarAxisSelectors-BTzcG8Zo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BxBqtnHC.js";import"./index-kLMD1fWd.js";import"./renderedTicksSlice-CMJWSazh.js";import"./index-DuFR1qMU.js";import"./fillDefinitions-_VNbgx2b.js";import"./CartesianChart-D9nUfS4V.js";import"./chartDataContext-BOojKRQS.js";import"./CategoricalChart-olnCsR4b.js";import"./CartesianAxis-BN7JVP-7.js";import"./tags-1ets24TJ.js";import"./Layer-CQPvILty.js";import"./Text-JqyC4B9c.js";import"./ZIndexLayer-CeMqIXzM.js";import"./Label-JYcbHtfC.js";import"./types-RBiYJc71.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-rMxVZ9BG.js";import"./symbol--gRScv8Z.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-DX4w6A1a.js";import"./Curve-SxA7h-6q.js";import"./step-CZYw-xmh.js";import"./useAnimationId-DfcOQyMU.js";import"./dataEntryStyles-DH6C5Zp8.js";import"./ActivePoints-BGN-i3hj.js";import"./Dot-B54ka4yk.js";import"./activeStyles-DQop2Xsr.js";import"./ErrorBarContext-BjZgATn7.js";import"./SetGraphicalItem-UdljUljB.js";import"./ActiveShapeUtils-CgvgwgL3.js";import"./useEffectiveDataKey-CdG7Pfmp.js";import"./Cross-CRRMD8AT.js";import"./Rectangle-DU9rpoKk.js";import"./util-Dxo8gN5i.js";import"./Sector-DOAlznpu.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
