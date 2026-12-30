import{r as f,R as e}from"./iframe-C3LuKeu5.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-UIEfUfxB.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D7YuBunP.js";import{C as k}from"./ComposedChart-dCZOqWrs.js";import{X as K}from"./XAxis-CKLOuVhx.js";import{L as v}from"./Legend-BsghA9Od.js";import{B as a}from"./Bar-BLCX39vr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CfRyrFc8.js";import"./get-DkFe6FfX.js";import"./Label-Hn7FHlXG.js";import"./Text-DMS1A51B.js";import"./ZIndexLayer-DjjWLIvu.js";import"./index-Bj_4e7Ax.js";import"./index-CH1bz6K6.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DjiaIk91.js";import"./redux-toolkit.esm-BT5Z6NBc.js";import"./zoomAnimationRegistry-BKBVsERT.js";import"./renderedTicksSlice-JhGRarrV.js";import"./index-DpLxRa2P.js";import"./index-CL8_z5f6.js";import"./axisSelectors-DEuqjOVq.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Bo135qYD.js";import"./tags-1ets24TJ.js";import"./Layer-BEbWYaFf.js";import"./types-CcRZO7Hy.js";import"./getTicks-WnKlnDsB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-C4uL4WvF.js";import"./index-DBqY3nX0.js";import"./fillDefinitions-CoKSLc8k.js";import"./CartesianChart-Cz2rX60h.js";import"./chartDataContext-4oI2m_f2.js";import"./CategoricalChart-BbQv1lDW.js";import"./Symbols-gnxOnTNS.js";import"./symbol-BA5-9k00.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-GKMWCIWl.js";import"./Rectangle-l2HhqZLJ.js";import"./useAnimationId-BJfcpnqf.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BAZlOz39.js";import"./tooltipContext-iLDYRLEn.js";import"./ErrorBarContext-Czy3e7eb.js";import"./activeRowSelectors-VT4mA_0Z.js";import"./activeStyles-DCW8jfR5.js";import"./SetGraphicalItem-CwqrU6vt.js";import"./getZIndexFromUnknown-M5X7GXY6.js";import"./useEffectiveDataKey-D03zpfMB.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
