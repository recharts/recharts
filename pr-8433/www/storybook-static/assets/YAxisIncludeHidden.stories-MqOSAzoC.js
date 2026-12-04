import{r as f,R as e}from"./iframe-DGK7ftz0.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-lzmryVHz.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Dz-dPokz.js";import{C as k}from"./ComposedChart-CFxz_cij.js";import{X as K}from"./XAxis-CmRF6NLt.js";import{L as v}from"./Legend-D3F03W60.js";import{B as a}from"./Bar-Bn2uadMq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-akUUVTvU.js";import"./get-cmkoey9f.js";import"./Label-DFnkEgTG.js";import"./Text-1Cmp6WqQ.js";import"./ZIndexLayer-ChM1w7wV.js";import"./index-EgHmP0q7.js";import"./index-DYMfj0qp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C0m5MCF0.js";import"./redux-toolkit.esm-U3D2IsDH.js";import"./axisSelectors-CV1muoOR.js";import"./diverging-D3eHVvZ2.js";import"./CartesianAxis-Bf7Npq0d.js";import"./Layer-DHy9Vh_A.js";import"./types-CrvBZoi4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DPxUqE76.js";import"./index-C08Q30EB.js";import"./index-BNAwBu-h.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-1Ukjj6JU.js";import"./index-P1d4iAqI.js";import"./fillDefinitions-DRPWsASc.js";import"./CartesianChart-ChAtQvw0.js";import"./chartDataContext-DgMb0i64.js";import"./CategoricalChart-3YRg5HVM.js";import"./Symbols-DDPDyP9r.js";import"./symbol-DUcwY-Cz.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BVhenc7R.js";import"./uniqBy-D2VTcnON.js";import"./iteratee-BR2GuT-t.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-lEAS4YlU.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Bfd14Ynl.js";import"./useAnimationId-anWuNFrB.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B8_13Bcq.js";import"./tooltipContext-BVu5zOUv.js";import"./ErrorBarContext-DCsxjvAN.js";import"./activeStyles-DwwCuQt3.js";import"./SetGraphicalItem-a3pbySYW.js";import"./getZIndexFromUnknown-CrN1BM2f.js";import"./useEffectiveDataKey-D7uJ8kcO.js";import"./useZoomAwareAnimation-CsMiRqeQ.js";import"./omit-BT72R42A.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
