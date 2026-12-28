import{r as f,R as e}from"./iframe-CUSbe4ub.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-0k1mqaAB.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CmOK1ko4.js";import{C as k}from"./ComposedChart-jbsJAa57.js";import{X as K}from"./XAxis-DEcKYjCp.js";import{L as v}from"./Legend-wd8_G05S.js";import{B as a}from"./Bar-DP1fEYyG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CNeuKUJg.js";import"./get-DkFe6FfX.js";import"./Label-BYo66Wkp.js";import"./Text-u32TAiX6.js";import"./ZIndexLayer-CsOstTOs.js";import"./index-D6pWpHmo.js";import"./index-2Ok4B1y0.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-EGRatTMn.js";import"./redux-toolkit.esm-Cx3BSvZP.js";import"./zoomAnimationRegistry-CYFkgqBu.js";import"./renderedTicksSlice-D2_HoRCa.js";import"./index-Uo9hPPmG.js";import"./index-CYodIYeE.js";import"./axisSelectors-THeD19Vk.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-CEj2rZTo.js";import"./tags-1ets24TJ.js";import"./Layer-i2wq7CbD.js";import"./types-Dkq0YXSG.js";import"./getTicks-B8mudKBU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-Baj-kcT7.js";import"./index-DzguIo3E.js";import"./fillDefinitions-c94fQWpS.js";import"./CartesianChart-DtYXhfla.js";import"./chartDataContext-JTrCRj9k.js";import"./CategoricalChart-BQicrq7H.js";import"./Symbols-x3wmQgkY.js";import"./symbol-Dfs3s4iK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CH2Av9ck.js";import"./Rectangle-BYp3zzqw.js";import"./useAnimationId-U0Eh2UHC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-okd4JAEZ.js";import"./tooltipContext-BRRf2XFn.js";import"./ErrorBarContext-CdvvzSTr.js";import"./activeRowSelectors-DUDDJ3D0.js";import"./activeStyles-CKBp_SfU.js";import"./SetGraphicalItem-D_ehySEa.js";import"./getZIndexFromUnknown-CRfdrRR7.js";import"./useEffectiveDataKey-2rKIU0tz.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
