import{r as f,R as e}from"./iframe-DfLrRbC6.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-QfagbZl4.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DfzaucB6.js";import{C as k}from"./ComposedChart-DCwuKg3f.js";import{X as K}from"./XAxis-BQWzMOrM.js";import{L as v}from"./Legend-nBbQke9K.js";import{B as a}from"./Bar-v0qpyrZ1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C28Dij1e.js";import"./get-cmkoey9f.js";import"./Label-Bpk2s3id.js";import"./Text-BX7Aii3G.js";import"./ZIndexLayer-BwilxKxZ.js";import"./index-BaBFqHdY.js";import"./index-BiofaY3y.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CFeSFUUM.js";import"./redux-toolkit.esm-CPEnOpkr.js";import"./axisSelectors-BWiGedLH.js";import"./diverging-BsGZqnRm.js";import"./CartesianAxis-BAZT6z2n.js";import"./Layer-CF3Gn38g.js";import"./types-DqbLoKLG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CGGJjLUj.js";import"./index-B1nzFQ7s.js";import"./index-0Bc8dhXK.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-XJXasRbC.js";import"./index-B02fm4KZ.js";import"./fillDefinitions-CSdVM3up.js";import"./CartesianChart-DK-tcUlS.js";import"./chartDataContext-yLVUs2bk.js";import"./CategoricalChart-DVUOXdIR.js";import"./Symbols-BkfLL8Fj.js";import"./symbol-DinY8aEz.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CckZmknc.js";import"./uniqBy-G6Nlzo7j.js";import"./iteratee-Bgf9h9uz.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BFeqIjQc.js";import"./Rectangle-aRGgLDXT.js";import"./useAnimationId-B2oCr5Qy.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DaU8--Ze.js";import"./tooltipContext-DZa_JZP_.js";import"./ErrorBarContext-CCkw_6EW.js";import"./activeStyles-BVvUOYuU.js";import"./SetGraphicalItem-Bbh3b_3I.js";import"./getZIndexFromUnknown-CpoRU-1Y.js";import"./useEffectiveDataKey-DYs2_4b0.js";import"./useZoomAwareAnimation-CNxSXd8z.js";import"./omit-B1Il0o79.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
