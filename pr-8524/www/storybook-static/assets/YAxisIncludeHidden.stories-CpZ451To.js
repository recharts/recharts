import{r as f,R as e}from"./iframe-ieYBWTn6.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-JC0oKklN.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-pqhXpRLi.js";import{C as k}from"./ComposedChart-BTbKSRWG.js";import{X as K}from"./XAxis-DDZAAiAX.js";import{L as v}from"./Legend-CLUeOxaL.js";import{B as a}from"./Bar-B0tNdRF_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BCmnxFMc.js";import"./get-DleaNqK5.js";import"./Label-CaXWeTAD.js";import"./Text-CpKDO70S.js";import"./ZIndexLayer-DIeNs9T1.js";import"./index-A8M7zU8Q.js";import"./index-ByBvgXaf.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DutgliCu.js";import"./redux-toolkit.esm-CHCdqMSX.js";import"./axisSelectors-8_m_deUC.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CFOhqtP9.js";import"./Layer-D314bt9I.js";import"./types-BbIMOpzU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CXsOVUZ5.js";import"./index-DEYZTl1e.js";import"./index-CboyX24T.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-DbX1ILWm.js";import"./index-hiAskVMN.js";import"./fillDefinitions-B0Rbvc-a.js";import"./CartesianChart-DPlMYqeS.js";import"./chartDataContext-6dY60kkl.js";import"./CategoricalChart-D_oCqT60.js";import"./Symbols-CnQNREmm.js";import"./symbol-tp9ePVaP.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./dataEntryStyles-Dx0xFJWQ.js";import"./Rectangle-DLdCQozY.js";import"./useAnimationId-StBRDMOK.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DLAsND50.js";import"./tooltipContext-DYM1d8Qk.js";import"./ErrorBarContext-Cd0fniwX.js";import"./activeStyles-CT3cOusV.js";import"./SetGraphicalItem-CEn_gzGV.js";import"./getZIndexFromUnknown-x4TiKE-l.js";import"./useEffectiveDataKey-B9nV70rL.js";import"./useZoomAwareAnimation-CePj-01b.js";import"./omit-1Szeojq0.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
