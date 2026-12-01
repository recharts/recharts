import{r as p,R as t}from"./iframe-BX2ZD4mp.js";import{L as n}from"./LineChart-K58q-axE.js";import{R as s}from"./zIndexSlice-BN_gi9xu.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Ck5WP0yk.js";import{X as d}from"./XAxis-AmWBgLB1.js";import{Y as y}from"./YAxis-BU9PATHF.js";import{L as u}from"./Legend-CRqim3Z7.js";import{L as h}from"./Line-CvZOIeym.js";import{T as g}from"./Tooltip-ftFKTTVn.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CMQCIS6y.js";import"./resolveDefaultProps-Ckl2gF3b.js";import"./get-cmkoey9f.js";import"./axisSelectors-CsQZrfvO.js";import"./redux-toolkit.esm-C9HE3hkZ.js";import"./index-C47SkiGv.js";import"./index-hYho0v__.js";import"./polarAxisSelectors-B5kAouOf.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D-s8eyQz.js";import"./index-IPKqMXHS.js";import"./index-BMcMwIld.js";import"./renderedTicksSlice-DBQCfy28.js";import"./index-OagmzZf1.js";import"./fillDefinitions-ohKfjuOk.js";import"./CartesianChart-DveLmlw2.js";import"./chartDataContext-hFWYaYXT.js";import"./CategoricalChart-Bpvhs88v.js";import"./CartesianAxis-Cc1rPqN_.js";import"./Layer-DxbfBdLE.js";import"./Text-CkBQQ9Kt.js";import"./ZIndexLayer-bYmQLB8R.js";import"./Label-BWPuvbdi.js";import"./types-l7yq1VH0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-DDMwFGVT.js";import"./symbol-CVo0cdSP.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CqmiDJKS.js";import"./uniqBy-UzWOPNRT.js";import"./iteratee-CL3BYdNt.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CmNqd63L.js";import"./Curve-DH8ZhUR-.js";import"./step-Dmrw4-MQ.js";import"./useZoomAwareAnimation-DwbjZ91O.js";import"./dataEntryStyles-DN-Vy3P0.js";import"./ActivePoints-ByUxeMjM.js";import"./Dot-D_rfGgo4.js";import"./activeStyles-DC-ctnWv.js";import"./useAnimationId-DO_e1tEN.js";import"./ErrorBarContext-z39xy89E.js";import"./SetGraphicalItem-7po3ahPB.js";import"./ActiveShapeUtils-j8mKaFGe.js";import"./useEffectiveDataKey-c90hFtLc.js";import"./Cross-zFAlEzNS.js";import"./Rectangle-TsvmTFQ6.js";import"./util-Dxo8gN5i.js";import"./Sector-GDfM2DIN.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
