import{r as p,R as t}from"./iframe-CR_mcCfX.js";import{L as n}from"./LineChart-BxV37anm.js";import{R as s}from"./zIndexSlice-Dhwc0Z2w.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BW949LS9.js";import{X as d}from"./XAxis-CFAagNe3.js";import{Y as y}from"./YAxis-C0s_3pLA.js";import{L as u}from"./Legend-C9XhPgaM.js";import{L as h}from"./Line-CxPNv4lx.js";import{T as g}from"./Tooltip-Bd_UQKcA.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D3_sYcZy.js";import"./resolveDefaultProps-C671DHTY.js";import"./get-cmkoey9f.js";import"./axisSelectors-CcjoELCa.js";import"./redux-toolkit.esm-Chotl_Iu.js";import"./index-DUc49uKa.js";import"./index-CqntDMgy.js";import"./polarAxisSelectors-D60fwHvH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DU15QziJ.js";import"./index-DqjZ011Z.js";import"./index-DKvRy9jC.js";import"./renderedTicksSlice-DTnkwMNf.js";import"./index-CzVEv2px.js";import"./fillDefinitions-C1lR_GlI.js";import"./CartesianChart-BJLGOx_5.js";import"./chartDataContext-CfQarzpj.js";import"./CategoricalChart-3xpfRX9h.js";import"./CartesianAxis-BwLKRNBp.js";import"./Layer-CRIJ0DFL.js";import"./Text-KuYHcGmU.js";import"./ZIndexLayer-ClKWA6Le.js";import"./Label-CJboekBr.js";import"./types-CcYFXYXb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-Bw1GCRX-.js";import"./symbol-7NLt7Jde.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BpXkTL92.js";import"./uniqBy-HPRKW2FK.js";import"./iteratee-B9cWmnpE.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CPJgSP3o.js";import"./Curve-Bo1E51NU.js";import"./step-OmlKUwtd.js";import"./useZoomAwareAnimation-BZUQw5PE.js";import"./dataEntryStyles-Dflowiem.js";import"./ActivePoints-BpKIu6KD.js";import"./Dot-Bx4pNH8-.js";import"./activeStyles-B8X_yZn6.js";import"./useAnimationId-BdxUM0ee.js";import"./ErrorBarContext-B7_eABe4.js";import"./SetGraphicalItem-D2joIyjr.js";import"./ActiveShapeUtils-BC7IwFq7.js";import"./useEffectiveDataKey-Ciy6JbEL.js";import"./Cross-DY8WvE2g.js";import"./Rectangle-D9QMFB8I.js";import"./util-Dxo8gN5i.js";import"./Sector-BmbqkIDa.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
