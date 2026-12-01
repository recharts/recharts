import{r as f,R as e}from"./iframe-YO__gFVG.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Du29HPWx.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Cf9o9RAU.js";import{C as k}from"./ComposedChart-BCg6gsNZ.js";import{X as K}from"./XAxis-DwN_bcXv.js";import{L as v}from"./Legend-BIFwnCQB.js";import{B as a}from"./Bar-fDAJXCCM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ClaMuBpj.js";import"./get-CjriyByo.js";import"./Label-DplVvtsd.js";import"./Text-BD2HJFbk.js";import"./ZIndexLayer-BdYpuVK7.js";import"./index-DD0anKWK.js";import"./index-TwnMK0gz.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C-Q1yNoD.js";import"./redux-toolkit.esm-Bvw5gtqz.js";import"./axisSelectors-Cc8JJNDw.js";import"./diverging-D_xLVi33.js";import"./CartesianAxis-B47BEavE.js";import"./Layer-Dk1VAaha.js";import"./types-uFHLFRBi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DEevquxd.js";import"./index-BzyuUfxA.js";import"./index-BlnV6Iw4.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DUYR-BE2.js";import"./index-BnvLAkiZ.js";import"./fillDefinitions-CTfJjxO_.js";import"./CartesianChart-BGnhN9MA.js";import"./chartDataContext-D66cWnFo.js";import"./CategoricalChart-MFZ5Dl1v.js";import"./Symbols-BwidfYja.js";import"./symbol-DB6vk-1F.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DJJt_qth.js";import"./uniqBy-C3ijKLRD.js";import"./iteratee-DT4jw7BT.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-BIG_wKsG.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DTbbYHiH.js";import"./useAnimationId-CpHsVcYn.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-O8tfyViN.js";import"./tooltipContext-BtdLIXzg.js";import"./ErrorBarContext-Ds-O_y7c.js";import"./activeStyles-BaMV93K9.js";import"./SetGraphicalItem-E9ZmCwq_.js";import"./getZIndexFromUnknown-DFkiidoz.js";import"./useEffectiveDataKey-DHKbT2hg.js";import"./omit-B5G1OfNn.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
