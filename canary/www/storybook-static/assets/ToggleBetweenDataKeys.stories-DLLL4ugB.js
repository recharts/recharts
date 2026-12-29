import{r as p,R as t}from"./iframe-BaRx6ZwK.js";import{L as n}from"./LineChart-CisJDRVj.js";import{R as s}from"./zIndexSlice-BN87_-2t.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BMtCdRvG.js";import{X as d}from"./XAxis-mI0sj2og.js";import{Y as y}from"./YAxis-ZMR7EMsE.js";import{L as u}from"./Legend-C-xktQAz.js";import{L as h}from"./Line-A3If_sXp.js";import{T as g}from"./Tooltip-B_vvAUnd.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D_TIVfdx.js";import"./resolveDefaultProps-qm-ezMFS.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DyIylT0q.js";import"./redux-toolkit.esm-RrZdwRSy.js";import"./index-CunurLVZ.js";import"./index-BLn5Si7Y.js";import"./viewport-CJ9WkdAr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BDZzFUFe.js";import"./index-xzMTSm_G.js";import"./renderedTicksSlice-DxvTxaw4.js";import"./index-Bfupvw30.js";import"./fillDefinitions-BzufqRlG.js";import"./CartesianChart-c-uAMO8E.js";import"./chartDataContext-DZq14Ug2.js";import"./CategoricalChart-DN5jUtqv.js";import"./getTicks-Bn41qLfT.js";import"./Text-DcEbS7pH.js";import"./ZIndexLayer-Byk6c16N.js";import"./CartesianAxis-Dlb6eFeH.js";import"./tags-1ets24TJ.js";import"./Layer-bSMHThbB.js";import"./Label-dNitBKq2.js";import"./types-BnsDMhmR.js";import"./zoomAnimationRegistry-DsOlRBPG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CI-Zi1gx.js";import"./symbol-pAyW8xjT.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-CuBHxpnV.js";import"./step-EC3vJNue.js";import"./useAnimationId-DIS18GUB.js";import"./dataEntryStyles-BFN6GuGX.js";import"./ActivePoints-Dark_1FK.js";import"./Dot-_86Ewb5u.js";import"./activeStyles-DFN_lzsr.js";import"./ErrorBarContext-Cja4CLCq.js";import"./SetGraphicalItem-wfbPTRER.js";import"./useIsDotOffScreen-P8HQuxNt.js";import"./ActiveShapeUtils-BHVC7TUR.js";import"./useEffectiveDataKey-CyObeTNQ.js";import"./Cross-1VhRyJMh.js";import"./Rectangle-B3i4Y1I9.js";import"./util-Dxo8gN5i.js";import"./Sector-JI1IEvEI.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
