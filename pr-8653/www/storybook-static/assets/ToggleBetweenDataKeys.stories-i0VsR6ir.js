import{r as p,R as t}from"./iframe-CmdtfSxF.js";import{L as m}from"./LineChart-CkeN6k-I.js";import{R as s}from"./zIndexSlice-B7nHmp7F.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D-pXByhs.js";import{X as d}from"./XAxis-CrexkxJF.js";import{Y as y}from"./YAxis-CDmAXNsM.js";import{L as u}from"./Legend-DdwfPhi5.js";import{L as h}from"./Line-8fhWar3-.js";import{T as g}from"./Tooltip-CPD08PUJ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-uIybAb9_.js";import"./resolveDefaultProps-CbVLJ7KW.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BGnrHXj8.js";import"./redux-toolkit.esm-BMxSG3Ts.js";import"./index-BTuufi2k.js";import"./index-CjZI12ez.js";import"./polarAxisSelectors-BizYIE1U.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-QAii66GR.js";import"./index-yLyu8Mwj.js";import"./renderedTicksSlice-et7gj3Ru.js";import"./index-iXW-eopO.js";import"./fillDefinitions-DLm6Myd-.js";import"./CartesianChart-BkCZBlbt.js";import"./chartDataContext-BB7Y6Hc5.js";import"./CategoricalChart-BGgzeeeF.js";import"./CartesianAxis-D1ffiz9_.js";import"./tags-1ets24TJ.js";import"./Layer-hm_j8yyZ.js";import"./Text-BSHjffKa.js";import"./ZIndexLayer-D3G_kSRO.js";import"./Label-C46cvg88.js";import"./types-DcX7e7d_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-D_6myWQq.js";import"./symbol-DeNbmQ_x.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-DvenGfEQ.js";import"./dataEntryStyles-BNB4xCN7.js";import"./Curve-I5BLWehe.js";import"./step-DRAzM98N.js";import"./useAnimationId-BIcXngWo.js";import"./ActivePoints-CFs7WLyc.js";import"./Dot-AT3lv_mL.js";import"./activeStyles-BBG0u_JV.js";import"./ErrorBarContext-CCR3CXjG.js";import"./SetGraphicalItem-Mvv1sWG6.js";import"./ActiveShapeUtils-BJAdjzYj.js";import"./useEffectiveDataKey-BjnRQnnF.js";import"./Cross-s1Hai029.js";import"./Rectangle-DiyyIKK7.js";import"./util-Dxo8gN5i.js";import"./Sector-9vHEoGD4.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
