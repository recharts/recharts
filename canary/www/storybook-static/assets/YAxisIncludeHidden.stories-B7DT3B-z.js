import{r as f,R as e}from"./iframe-DyBV2mI_.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Chcdw-Xp.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DLfQjP_w.js";import{C as k}from"./ComposedChart-CFxaXdpu.js";import{X as K}from"./XAxis-BbyLJeEy.js";import{L as v}from"./Legend-C3hi0M0o.js";import{B as a}from"./Bar-COQ5nAsH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CDX6pAov.js";import"./get-cmkoey9f.js";import"./Label-62X-Fp1o.js";import"./Text-BS3g4wrc.js";import"./ZIndexLayer-1JmuSZOQ.js";import"./index-Dt6eFUPw.js";import"./index-BVPnsByl.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DzNhBx7U.js";import"./redux-toolkit.esm-FB-WAGaG.js";import"./axisSelectors-BQ1z9j9P.js";import"./diverging-7JpMUGO3.js";import"./CartesianAxis-CBan6fv_.js";import"./Layer-Dx0NtBQ5.js";import"./types-Blkc_O9S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice--l3f3Bwo.js";import"./index-DRD6jef1.js";import"./index-dAAr4Ymw.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BIsW3x3q.js";import"./index-BaK4wFtT.js";import"./fillDefinitions-CW2CjTmB.js";import"./CartesianChart-BrnS5PnU.js";import"./chartDataContext-OhPEEELT.js";import"./CategoricalChart-CeOKTw1D.js";import"./Symbols-DzqTWIyH.js";import"./symbol-BdPgkXNH.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BVj7rgpd.js";import"./uniqBy-DjZs61Ks.js";import"./iteratee-BCJVgWEt.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-C6zY_ed5.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DiQddJAK.js";import"./useAnimationId-D4-u5QNn.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CPiHb3xD.js";import"./tooltipContext-CJ0AFRxE.js";import"./ErrorBarContext-B7O_0930.js";import"./activeStyles-DbxuyozD.js";import"./SetGraphicalItem-C7b2sY1B.js";import"./getZIndexFromUnknown-RbvuV5vQ.js";import"./useEffectiveDataKey-DcDuexdL.js";import"./useZoomAwareAnimation-dxsJOMhW.js";import"./omit-d06MGsjf.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
