import{r as f,R as e}from"./iframe-CNrhsO2T.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DP4ta60F.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D9alHz-i.js";import{C as k}from"./ComposedChart-BgsD6GDd.js";import{X as K}from"./XAxis-C7_mXuC0.js";import{L as v}from"./Legend-D7MFEBm2.js";import{B as a}from"./Bar-C-zXomxD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DkRACRiV.js";import"./get-cmkoey9f.js";import"./Label-BSEreKQU.js";import"./Text-DlGwU-br.js";import"./ZIndexLayer-BFXI4C0l.js";import"./index-Sp6KAnsm.js";import"./index-EG9LbxHx.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B12R_Uc-.js";import"./redux-toolkit.esm-jqwNFPNw.js";import"./axisSelectors-DI4eA2Ot.js";import"./diverging-CntMDjt9.js";import"./CartesianAxis-BvOVUgw2.js";import"./Layer-CsoxoaJs.js";import"./types-DMhm0X2H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DvRmAOkW.js";import"./index-D0rytVzf.js";import"./index-CNzijC94.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-ClkWiEmB.js";import"./index-Dbp3ZrDh.js";import"./fillDefinitions-_XIEt2CN.js";import"./CartesianChart-itH3bahS.js";import"./chartDataContext-C41Uu4Kb.js";import"./CategoricalChart-DdKjBIHk.js";import"./Symbols-CohMCYZS.js";import"./symbol-Cd9_TCBB.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BcUIpd47.js";import"./uniqBy-BLjtB2Mp.js";import"./iteratee-DTYttQM2.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-jm3RV3pE.js";import"./Rectangle-DVv2kRDe.js";import"./useAnimationId-CcY7vPNp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CThu-h82.js";import"./tooltipContext-vizN6ikz.js";import"./ErrorBarContext-D-dxmawj.js";import"./activeStyles-Bp-h9qPG.js";import"./SetGraphicalItem-BFHC0F5T.js";import"./getZIndexFromUnknown-GstQrNpR.js";import"./useEffectiveDataKey-9xHBCpMc.js";import"./useZoomAwareAnimation-DE6jPKHF.js";import"./omit-DGjDixkW.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
