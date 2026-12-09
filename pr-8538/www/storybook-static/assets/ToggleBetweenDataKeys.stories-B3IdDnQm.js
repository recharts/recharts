import{r as p,R as t}from"./iframe-BMava3DE.js";import{L as m}from"./LineChart-CZv9ggsU.js";import{R as s}from"./zIndexSlice-CApKp078.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-d7v29jH1.js";import{X as d}from"./XAxis-ByXclSB-.js";import{Y as y}from"./YAxis-zPLuZUNH.js";import{L as u}from"./Legend-Dajp9mu0.js";import{L as h}from"./Line-7-_eboZ6.js";import{T as g}from"./Tooltip-C_kdUcb8.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Dmivv9eX.js";import"./resolveDefaultProps-4fyMmEhK.js";import"./get-DkFe6FfX.js";import"./axisSelectors-pTfBsWlI.js";import"./redux-toolkit.esm-BKApAzqy.js";import"./index-Dosbcytq.js";import"./index-ZmR1rOs6.js";import"./polarAxisSelectors-CkkTN-Em.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Gpgm8KG0.js";import"./index-COTgvlHN.js";import"./renderedTicksSlice-DzORy50D.js";import"./index-BZeoE-2F.js";import"./fillDefinitions-CiSF6uK4.js";import"./CartesianChart-Cl8Etp44.js";import"./chartDataContext-BozKVY4l.js";import"./CategoricalChart-nUPLIK49.js";import"./CartesianAxis-DDhg9nJ3.js";import"./tags-1ets24TJ.js";import"./Layer-DmWs44o6.js";import"./Text-bnbASbOY.js";import"./ZIndexLayer-7_ZkvGgu.js";import"./Label-CpRH5H92.js";import"./types-6Q69U2CS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DxQx_7BC.js";import"./symbol-D59aXtWK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-CfbOXwsp.js";import"./Curve-CPLHqkPW.js";import"./step-BOm4Z1hj.js";import"./useAnimationId-DSBBnBTb.js";import"./dataEntryStyles-00TcN170.js";import"./ActivePoints-CU7Pas-1.js";import"./Dot-DLxVRd_l.js";import"./activeStyles-CvGFeNc-.js";import"./ErrorBarContext-BkmMld2w.js";import"./SetGraphicalItem-BCUwGc3b.js";import"./ActiveShapeUtils-DWsyoTGP.js";import"./useEffectiveDataKey-CVrdhLZG.js";import"./Cross-n8PC1Btr.js";import"./Rectangle-CwzM5MV_.js";import"./util-Dxo8gN5i.js";import"./Sector-DcqTiFxS.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
