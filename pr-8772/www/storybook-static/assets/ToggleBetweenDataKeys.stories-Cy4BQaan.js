import{r as p,R as t}from"./iframe-BAEdY-UB.js";import{L as n}from"./LineChart-Br-zYuYV.js";import{R as s}from"./zIndexSlice-CEDOkPPZ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Bb8dhJsW.js";import{X as d}from"./XAxis-C9ZwEMKN.js";import{Y as y}from"./YAxis-DX4pgh1O.js";import{L as u}from"./Legend-DXt64HOT.js";import{L as h}from"./Line-CKDlEIDS.js";import{T as g}from"./Tooltip-uCzDyklr.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B28CHJLe.js";import"./resolveDefaultProps-20xA80er.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CbO8QMxl.js";import"./redux-toolkit.esm-I56mrx0Y.js";import"./index-C-VClllc.js";import"./index-Dkxh3UPc.js";import"./polarAxisSelectors-BzYcvrR9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DK2LWjxp.js";import"./index-DCFln26a.js";import"./renderedTicksSlice-DsHYbH00.js";import"./index-DFgTYTsf.js";import"./fillDefinitions-_YsnRtdK.js";import"./CartesianChart-DuCkXIFL.js";import"./chartDataContext-BX2fpsZF.js";import"./CategoricalChart-1APGZb1y.js";import"./CartesianAxis-CobFRwgc.js";import"./tags-1ets24TJ.js";import"./Layer-VosZ5swt.js";import"./Text-uykBUvNg.js";import"./ZIndexLayer-bmBFPXSo.js";import"./Label-GMmpwBsH.js";import"./types-IWSV7bPH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BR_p2Zmb.js";import"./symbol-8u8v2_wE.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-D5VS5N5T.js";import"./step-CN2FWmKv.js";import"./zoomAnimationRegistry-CkEfY7eA.js";import"./useAnimationId-Dc2-r9ta.js";import"./dataEntryStyles-C4CCoXBA.js";import"./ActivePoints-Cau1NRfm.js";import"./Dot-Bw2xpxIB.js";import"./activeStyles-DMH_0hNp.js";import"./ErrorBarContext-o8ks4Ty_.js";import"./SetGraphicalItem-Dg7NWyxH.js";import"./useIsDotOffScreen-BE-p09pM.js";import"./ActiveShapeUtils-W58So4Bm.js";import"./useEffectiveDataKey-C0A5jIIW.js";import"./Cross-BTSeS2D4.js";import"./Rectangle-BC_VxA2e.js";import"./util-Dxo8gN5i.js";import"./Sector-Dj8eXRT2.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};
