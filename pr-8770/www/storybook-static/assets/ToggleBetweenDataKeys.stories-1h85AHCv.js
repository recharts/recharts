import{r as p,R as t}from"./iframe-CUOcZ7-y.js";import{L as m}from"./LineChart-CmdaMOrI.js";import{R as s}from"./zIndexSlice-D7sLOh3C.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CEewGge4.js";import{X as d}from"./XAxis-DWePWK_X.js";import{Y as y}from"./YAxis-C2E2X2LO.js";import{L as u}from"./Legend-jHuFdmbH.js";import{L as h}from"./Line-NYaGu0O_.js";import{T as g}from"./Tooltip-MkPVwwrP.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-GtX1FCWx.js";import"./resolveDefaultProps-BbiufCvh.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CacJofA_.js";import"./redux-toolkit.esm-CZrG8pxK.js";import"./index-huZrJbzC.js";import"./index-CWinYF8s.js";import"./polarAxisSelectors-CDLfRhCv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BXhhTtWB.js";import"./index-Bm_tTW9J.js";import"./renderedTicksSlice-DVQN4dDR.js";import"./index-pRo8y8JI.js";import"./fillDefinitions-D4V5rAYV.js";import"./CartesianChart-BbfjN53p.js";import"./chartDataContext-B8ytyL7b.js";import"./CategoricalChart-CZeANZnR.js";import"./CartesianAxis-TpTBwut3.js";import"./tags-1ets24TJ.js";import"./Layer-pRH1dFyo.js";import"./Text-CDRysOwJ.js";import"./ZIndexLayer-aFfbGHsr.js";import"./Label-CKmVEHYH.js";import"./types-oLPF9o_D.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-D74FJoSx.js";import"./symbol-Cxde0Dbu.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-BFsKKDtZ.js";import"./dataEntryStyles-DKZH49Kn.js";import"./Curve-DvrveXnb.js";import"./step-tD2NeLNL.js";import"./useAnimationId-xBJtgWeF.js";import"./ActivePoints-C0MmyPC-.js";import"./Dot-DiUcoiRj.js";import"./activeStyles-Bz5oJTHy.js";import"./ErrorBarContext-pLRve18a.js";import"./SetGraphicalItem-B-_o5FgC.js";import"./ActiveShapeUtils-NhwvBfak.js";import"./useEffectiveDataKey-DmDjsr6A.js";import"./Cross-6ooit3yo.js";import"./Rectangle-BfAWvAdJ.js";import"./util-Dxo8gN5i.js";import"./Sector-c4-npozW.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
