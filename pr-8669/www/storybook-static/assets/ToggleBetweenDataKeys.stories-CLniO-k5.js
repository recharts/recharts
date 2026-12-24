import{r as p,R as t}from"./iframe-Dtz36kF9.js";import{L as m}from"./LineChart-CEQDQUZd.js";import{R as s}from"./zIndexSlice-C95KQRU9.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BlbQkT33.js";import{X as d}from"./XAxis-B-xvXGUK.js";import{Y as y}from"./YAxis-Bd7oftid.js";import{L as u}from"./Legend-DsGrSS20.js";import{L as h}from"./Line-zPzYskSo.js";import{T as g}from"./Tooltip-CmdjGk7g.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C7riDdME.js";import"./resolveDefaultProps-Cucm-EkH.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C2UrAbNp.js";import"./redux-toolkit.esm-DbcOLvSI.js";import"./index-DxzK5kKc.js";import"./index-CGMuCvrm.js";import"./polarAxisSelectors-DtRZKdV4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CgLK5BIJ.js";import"./index-CYFAlnbt.js";import"./renderedTicksSlice-C4kerW9b.js";import"./index-B7qSlXhu.js";import"./fillDefinitions-Br0PgZNB.js";import"./CartesianChart-BsVR-XR0.js";import"./chartDataContext-EcUnH2md.js";import"./CategoricalChart-DQhNKaaE.js";import"./CartesianAxis-CRok0_r_.js";import"./tags-1ets24TJ.js";import"./Layer-Bl7Z3srU.js";import"./Text-Dq0qmzea.js";import"./ZIndexLayer-C3b1odwG.js";import"./Label-D07Ib0Ee.js";import"./types-CoLVgk8-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CGzzXLe-.js";import"./symbol-BG_ARKpA.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-D2y9NSkS.js";import"./dataEntryStyles-CqDuDljr.js";import"./Curve-Bg839w-O.js";import"./step-AejvJTmA.js";import"./useAnimationId-D_fR_hfZ.js";import"./ActivePoints-S9N6PuNs.js";import"./Dot-B-LHTQCm.js";import"./activeStyles-CNK976MB.js";import"./ErrorBarContext-BHgvkLEH.js";import"./SetGraphicalItem-Clx_uoaH.js";import"./ActiveShapeUtils-Dq4PvioY.js";import"./useEffectiveDataKey-gPqQk3nn.js";import"./Cross-BwkKN6TL.js";import"./Rectangle-DWC32nDm.js";import"./util-Dxo8gN5i.js";import"./Sector-KJpmQXss.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
