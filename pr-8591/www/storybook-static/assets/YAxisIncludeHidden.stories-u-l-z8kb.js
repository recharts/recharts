import{r as f,R as e}from"./iframe-C7OksGVC.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BaZJYgV1.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CiL0sSmV.js";import{C as k}from"./ComposedChart-Dh3PEaL8.js";import{X as K}from"./XAxis-DbDPnEeV.js";import{L as v}from"./Legend-CDo0vl_q.js";import{B as a}from"./Bar-DxspKBKO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CXkZUbLH.js";import"./get-DkFe6FfX.js";import"./Label-CCs-Gsvr.js";import"./Text-BDYnsBmv.js";import"./ZIndexLayer-Ci1i8Z75.js";import"./index-RlnYUDMJ.js";import"./index-A1YsO_AI.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-9ecwrGTV.js";import"./redux-toolkit.esm-B07V3gAV.js";import"./axisSelectors-Cg_M-QDm.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-xzZr3Oug.js";import"./tags-1ets24TJ.js";import"./Layer-CYAIr57f.js";import"./types-BVDByU0-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cfv_RqJd.js";import"./index-D-PAThIN.js";import"./index-Bd6pWoWy.js";import"./RechartsWrapper-F3Ay88qj.js";import"./index-CKJVaGKM.js";import"./fillDefinitions-Bz_5fqfQ.js";import"./CartesianChart-8MxDWDzk.js";import"./chartDataContext-CcfvLoA1.js";import"./CategoricalChart-CYF0DSwS.js";import"./Symbols-BgggDR45.js";import"./symbol-XGrI5WXs.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D3tRXXI2.js";import"./Rectangle-V5GoO0dl.js";import"./useAnimationId-sdtlKdnD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CYCA7Czk.js";import"./tooltipContext-8tLh83dp.js";import"./ErrorBarContext-D0HGObyK.js";import"./activeStyles-DGz2MfSk.js";import"./SetGraphicalItem-B-3xM5bo.js";import"./getZIndexFromUnknown-Bgrvra4L.js";import"./useEffectiveDataKey-BdM8sPjI.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
