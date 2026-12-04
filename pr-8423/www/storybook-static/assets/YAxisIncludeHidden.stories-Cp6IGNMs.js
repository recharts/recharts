import{r as f,R as e}from"./iframe-h794G4Sj.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Oaf1urWW.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-fa8JD1c9.js";import{C as k}from"./ComposedChart-D7oSHoNP.js";import{X as K}from"./XAxis-B9e4GSpX.js";import{L as v}from"./Legend-DJBtnV0l.js";import{B as a}from"./Bar-GoSwmW4j.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-De7ErHWO.js";import"./get-cmkoey9f.js";import"./Label-Cmvz8pQK.js";import"./Text-D1POLMSv.js";import"./ZIndexLayer-DZTbsFii.js";import"./index-BZ0Ccd3G.js";import"./index-DBGzGKlO.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BMHHxtCy.js";import"./redux-toolkit.esm-BFpNA_gk.js";import"./axisSelectors-SSDbeytH.js";import"./diverging-DqT7rVOj.js";import"./CartesianAxis-DEns_wVK.js";import"./Layer-op-XsDsj.js";import"./types-DUcX0zXJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D373awOc.js";import"./index-CUkUjyeS.js";import"./index-Q5WUkjul.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-m6iQ7cUB.js";import"./index-DD1DHM3v.js";import"./fillDefinitions-C6k7Ztsx.js";import"./CartesianChart-TpkrowFj.js";import"./chartDataContext-DAXHxWmA.js";import"./CategoricalChart-Cl_ShRLp.js";import"./Symbols-D0gQs-bd.js";import"./symbol-BTcFaYQk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-B5euwL7Q.js";import"./uniqBy-DwccZsX1.js";import"./iteratee-CouMBgJB.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-D-UKgLz5.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BBTH01Ch.js";import"./useAnimationId-B8KuKJI3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-iO6Nil77.js";import"./tooltipContext-DqP1-TaJ.js";import"./ErrorBarContext-fL-metzF.js";import"./activeStyles-D-M9lTY0.js";import"./SetGraphicalItem-CKGXrCVU.js";import"./getZIndexFromUnknown-tRC0FTIw.js";import"./useEffectiveDataKey-DNsSTqkn.js";import"./useZoomAwareAnimation-DJ8ZkwK1.js";import"./omit-nNB4pXee.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
