import{r as p,R as t}from"./iframe-CI4iyica.js";import{L as m}from"./LineChart-BISpXg0W.js";import{R as s}from"./zIndexSlice-qOJEUn39.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DLEjtoKH.js";import{X as d}from"./XAxis-CINE8Eoi.js";import{Y as y}from"./YAxis-DjSBV_vL.js";import{L as u}from"./Legend-DglDJb0W.js";import{L as h}from"./Line-CLXrvDvc.js";import{T as g}from"./Tooltip-CWn77LOn.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-ZbS26mdM.js";import"./resolveDefaultProps-srhr2y0C.js";import"./get-DkFe6FfX.js";import"./axisSelectors-ox5R-0yr.js";import"./redux-toolkit.esm-Dw5ZW75S.js";import"./index-C820_adH.js";import"./index-CIw3czyz.js";import"./polarAxisSelectors-DyMBQ1Fp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BC6qPvh3.js";import"./index-CFjfEa6Y.js";import"./renderedTicksSlice-AFoRVC8a.js";import"./index-D4PT38uQ.js";import"./fillDefinitions-UiuDyAT5.js";import"./CartesianChart-CKnCa6w0.js";import"./chartDataContext-Be4msZ70.js";import"./CategoricalChart-CbGDyGXO.js";import"./CartesianAxis-Bh1hB0_l.js";import"./tags-1ets24TJ.js";import"./Layer-BpvT4k6Z.js";import"./Text-D5Ex4cOd.js";import"./ZIndexLayer-Ci2K6qeh.js";import"./Label-Kyz10qCs.js";import"./types-u9rwuA6s.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-D5PZYmPK.js";import"./symbol-ChxBkbFk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-Ca3JuMw8.js";import"./dataEntryStyles-JI_gDZ4k.js";import"./Curve-CNVcLTB2.js";import"./step-CpOVUhWH.js";import"./useAnimationId-BaecgGHD.js";import"./ActivePoints-Bwv6aRs2.js";import"./Dot-EksVgZSM.js";import"./activeStyles-CC3G9KDp.js";import"./ErrorBarContext-CZMuZQdG.js";import"./SetGraphicalItem-BE88Rpeg.js";import"./ActiveShapeUtils-CvB4POn4.js";import"./useEffectiveDataKey-CAtjhEaj.js";import"./Cross-CZffDXdm.js";import"./Rectangle-P5KkurTz.js";import"./util-Dxo8gN5i.js";import"./Sector-1aIc6wS-.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
