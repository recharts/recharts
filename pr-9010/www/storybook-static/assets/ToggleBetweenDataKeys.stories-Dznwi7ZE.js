import{r as p,R as t}from"./iframe-j5n-ak9P.js";import{L as n}from"./LineChart-DYsq0amF.js";import{R as s}from"./zIndexSlice-D2n8CObK.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BO9EDjIK.js";import{X as d}from"./XAxis-dDi_e2KX.js";import{Y as y}from"./YAxis-BEi4Jyr9.js";import{L as u}from"./Legend-CVcNoFmz.js";import{L as h}from"./Line-KZkdhsjy.js";import{T as g}from"./Tooltip-ClaFyKS3.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bs5QDBv3.js";import"./resolveDefaultProps-Bvv4D0o9.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Xt7VOpWZ.js";import"./redux-toolkit.esm-CUW6cEsC.js";import"./index-DQcmNSVg.js";import"./index-8XruwyLN.js";import"./viewport-8JQ8Fcij.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-z_Z7oGU5.js";import"./index-DWIrUoCq.js";import"./renderedTicksSlice-DApC_M6d.js";import"./index-D7termeg.js";import"./fillDefinitions-DrfLNtVO.js";import"./CartesianChart-Dop_GBHj.js";import"./chartDataContext-MXTVVFKB.js";import"./CategoricalChart-C74Foe9t.js";import"./getTicks-CsCby9YI.js";import"./Text-CzD7_MoZ.js";import"./ZIndexLayer-DESt4Aik.js";import"./CartesianAxis-BjYXU0ht.js";import"./tags-1ets24TJ.js";import"./Layer-C5OIJZfB.js";import"./Label-bLvmB8OI.js";import"./types-DZYYsXib.js";import"./zoomAnimationRegistry-B0UNVgVE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BFdBgD3x.js";import"./symbol-B5GTFl1l.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-BHNGQ49Q.js";import"./step-DAb5xyMN.js";import"./useAnimationId-dkHgVeLE.js";import"./dataEntryStyles-CkFgg4qA.js";import"./ActivePoints-DDYx1ivQ.js";import"./Dot-Dx_1VoSj.js";import"./activeStyles-BDmvPcGm.js";import"./ErrorBarContext-BSzVMHeL.js";import"./SetGraphicalItem-C1HkTZ6i.js";import"./useIsDotOffScreen-Skh6yMkX.js";import"./ActiveShapeUtils-5eMEx_FC.js";import"./useEffectiveDataKey-DK_apZri.js";import"./Cross-DlGzGiwK.js";import"./Rectangle-3hjFU0y1.js";import"./util-Dxo8gN5i.js";import"./Sector-BXiEb3eG.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
