import{r as p,R as t}from"./iframe-BKbzpc9F.js";import{L as m}from"./LineChart-DYfn9bVO.js";import{R as s}from"./zIndexSlice-whSzxLuy.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BPJFqxwv.js";import{X as d}from"./XAxis-DcJx7B7q.js";import{Y as y}from"./YAxis-BVumdnyZ.js";import{L as u}from"./Legend-BnExI1gZ.js";import{L as h}from"./Line-FTHzq7I5.js";import{T as g}from"./Tooltip-CagTdklC.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DmdrEyUY.js";import"./resolveDefaultProps-BhzQLT97.js";import"./get-DkFe6FfX.js";import"./axisSelectors-zXyD4Hry.js";import"./redux-toolkit.esm-B63v5tK6.js";import"./index-DZH3ERku.js";import"./index-B4D3SGAq.js";import"./polarAxisSelectors-B9XmhM5D.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CKeBO3Zh.js";import"./index-cufGirDL.js";import"./renderedTicksSlice-D7T-ckGs.js";import"./index-DVNcEziL.js";import"./fillDefinitions-DP-IIanh.js";import"./CartesianChart-B6UpJCKi.js";import"./chartDataContext-BfzHPWfm.js";import"./CategoricalChart-CAdKp0SV.js";import"./CartesianAxis-DxPBZBK-.js";import"./tags-1ets24TJ.js";import"./Layer-LqrRcF8c.js";import"./Text-DrxIdZGX.js";import"./ZIndexLayer-DqVfkzfH.js";import"./Label-CwqB9uS2.js";import"./types-CQGbymIq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DQrXZ8Fe.js";import"./symbol-DTxJ33kn.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-BLTyt6hI.js";import"./dataEntryStyles-_T3_AIMW.js";import"./Curve-Di9sGgU7.js";import"./step-Crp2aZw5.js";import"./useAnimationId-CBalTV-K.js";import"./ActivePoints-Bart4qM-.js";import"./Dot-D7OTV4T4.js";import"./activeStyles-C6w9r86G.js";import"./ErrorBarContext-CExw3_fe.js";import"./SetGraphicalItem-D6m8XRnx.js";import"./ActiveShapeUtils-CybG6HPt.js";import"./useEffectiveDataKey-bGrkve_B.js";import"./Cross-jOpa4-tv.js";import"./Rectangle-CEIBCUpg.js";import"./util-Dxo8gN5i.js";import"./Sector-CSCAIzyh.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
