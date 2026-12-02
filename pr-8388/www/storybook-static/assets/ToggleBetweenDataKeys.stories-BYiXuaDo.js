import{r as p,R as t}from"./iframe-Bhv6Ivh7.js";import{L as n}from"./LineChart-C-UOxsr-.js";import{R as s}from"./zIndexSlice-BGSrxzSL.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D2oYkpx9.js";import{X as d}from"./XAxis-Dcx-PX5p.js";import{Y as y}from"./YAxis-Dslsy9w_.js";import{L as u}from"./Legend-DenJVsNp.js";import{L as h}from"./Line-BCfLQO5O.js";import{T as g}from"./Tooltip-CHFu3Kno.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-n7CwVPln.js";import"./resolveDefaultProps-Tf2BE905.js";import"./get-cmkoey9f.js";import"./axisSelectors-Dm9VYkR7.js";import"./redux-toolkit.esm-BGvj3TY7.js";import"./index-C3D7TXBy.js";import"./index-CHwuv0yx.js";import"./polarAxisSelectors-Cru3LNIP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DflXTVq6.js";import"./index-CeZtjNrb.js";import"./index-B9u6GPar.js";import"./renderedTicksSlice-DaEfy1Xx.js";import"./index-4biOgprN.js";import"./fillDefinitions-Ny-dxqLg.js";import"./CartesianChart-dY9s-Snj.js";import"./chartDataContext-DGESNEbp.js";import"./CategoricalChart-CU7aXLtC.js";import"./CartesianAxis-D0GMwyVk.js";import"./Layer-BbisCJki.js";import"./Text-D09zj_Nf.js";import"./ZIndexLayer-DjHEC3xF.js";import"./Label-vTO5h2mE.js";import"./types-PXk-_FJK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CMIaj3RX.js";import"./symbol-Cg9NAZdQ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CFSTuOwk.js";import"./uniqBy-Bj8GhknM.js";import"./iteratee-CPFGkPSJ.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BTS9pPd4.js";import"./Curve-Btivpzec.js";import"./step-BXPUqF_9.js";import"./useZoomAwareAnimation-D5YwYzFV.js";import"./dataEntryStyles-CXtKz3Gs.js";import"./ActivePoints-B8E0qZ8o.js";import"./Dot-gvqvg3Ii.js";import"./activeStyles-2a5MoTqI.js";import"./useAnimationId-ChmYqMUR.js";import"./ErrorBarContext-gGiA9tf6.js";import"./SetGraphicalItem-Dr1MNmyO.js";import"./ActiveShapeUtils-GVehEF75.js";import"./useEffectiveDataKey-CcQwfML6.js";import"./Cross-iJEzdWhk.js";import"./Rectangle-Dve_VHES.js";import"./util-Dxo8gN5i.js";import"./Sector-BNi_y7qg.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
