import{r as f,R as e}from"./iframe-BlHu0135.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BIr4mGJg.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Ba7c4Jns.js";import{C as k}from"./ComposedChart-CQwy0_uY.js";import{X as K}from"./XAxis-CtgRa_N1.js";import{L as v}from"./Legend-CDeXfn3c.js";import{B as a}from"./Bar-PvwVxQAd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BcSnRbuN.js";import"./get-cmkoey9f.js";import"./Label-CsKC_4BR.js";import"./Text-Bn1JWf1L.js";import"./ZIndexLayer-BlmC74IV.js";import"./index-B_EQXDUV.js";import"./index-D2_ZpcBo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DLbI0tRJ.js";import"./redux-toolkit.esm-Cd4WipSG.js";import"./axisSelectors-BiwRCxwi.js";import"./diverging-BwuF3ZRU.js";import"./CartesianAxis-0lBN6yqE.js";import"./Layer-DWT2iXSu.js";import"./types-CyQvDS7-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-3HoBmwSM.js";import"./index-xsBDTeCC.js";import"./index-CvqWRl12.js";import"./RechartsWrapper-DGBuxDy9.js";import"./index-CpLZTgc0.js";import"./fillDefinitions-WuD73wxd.js";import"./CartesianChart-QrXcP8to.js";import"./chartDataContext-BYvMVvdd.js";import"./CategoricalChart-Cj92lbCL.js";import"./Symbols-DO0q3A5g.js";import"./symbol-BqQaDb1S.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Bq2Ki5WG.js";import"./uniqBy-DkaiuRKj.js";import"./iteratee-HWEoBxDo.js";import"./isArguments-C5dUpGuG.js";import"./dataEntryStyles-C6m59olP.js";import"./Rectangle-HlTnOcnS.js";import"./useAnimationId-bf63GnmC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CuinnI7K.js";import"./tooltipContext-ByK7JaF1.js";import"./ErrorBarContext-C9vIjqS1.js";import"./activeStyles-DItxUczd.js";import"./SetGraphicalItem-BSa8lGUR.js";import"./getZIndexFromUnknown-DCpeYOXF.js";import"./useEffectiveDataKey-CKHowKCW.js";import"./useZoomAwareAnimation-Bsw6Ylea.js";import"./omit-572MKni2.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ye as __namedExportsOrder,be as default};
