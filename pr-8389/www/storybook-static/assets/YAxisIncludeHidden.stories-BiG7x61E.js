import{r as f,R as e}from"./iframe-BfzIQHGG.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BRq_Or8T.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-GBpCxI1D.js";import{C as k}from"./ComposedChart-DksB9m3M.js";import{X as K}from"./XAxis--zTm5vNr.js";import{L as v}from"./Legend-BaTC1lwh.js";import{B as a}from"./Bar-CvGRe6m_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-yOaJrwjR.js";import"./get-cmkoey9f.js";import"./Label-OfKf3V_n.js";import"./Text-17QF-C_w.js";import"./ZIndexLayer-ZqO_EFEX.js";import"./index-BGr50Yd8.js";import"./index-CNjAtr_T.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-fjTHClRI.js";import"./redux-toolkit.esm-DY1eJaNR.js";import"./axisSelectors-BGFsVo4l.js";import"./diverging-CBLH7H9-.js";import"./CartesianAxis-DWiEgWU7.js";import"./Layer-CVKMKJCN.js";import"./types-DxKs4Dli.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DwhNS_Wp.js";import"./index-CfotpF01.js";import"./index-C3rW0vIU.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-B95_nW0E.js";import"./index-Dt7RoKV6.js";import"./fillDefinitions-t1v2mkly.js";import"./CartesianChart-C5GeVw46.js";import"./chartDataContext-C37yUBDb.js";import"./CategoricalChart-Cs6j6uEK.js";import"./Symbols-DDETMCdN.js";import"./symbol-DIRolr_G.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-jlHAVYEa.js";import"./uniqBy-BpdceXP8.js";import"./iteratee-CBHOPHx8.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CF4l4UwA.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DdyDxp8L.js";import"./useAnimationId-o4ZF7h-e.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DnmSEhB_.js";import"./tooltipContext-Doyjy6tt.js";import"./ErrorBarContext-DOjV6xsD.js";import"./activeStyles-B2bcr51b.js";import"./SetGraphicalItem-CbC-_YXZ.js";import"./getZIndexFromUnknown-DSVge_zH.js";import"./useEffectiveDataKey-BoHjZXlv.js";import"./useZoomAwareAnimation-B0PGl5cm.js";import"./omit-DjhxpvCW.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
