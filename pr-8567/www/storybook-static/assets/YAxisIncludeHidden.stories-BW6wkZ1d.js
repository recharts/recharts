import{r as f,R as e}from"./iframe-oNmM-53W.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-C_kGO-tO.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CkBSb8D6.js";import{C as k}from"./ComposedChart-BlAvKu1m.js";import{X as K}from"./XAxis-DJeCVvM1.js";import{L as v}from"./Legend-BgED7H4y.js";import{B as a}from"./Bar-C0u-caNM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CdOEG0B8.js";import"./get-DkFe6FfX.js";import"./Label-AmC0xs2v.js";import"./Text-o_6iJ_6E.js";import"./ZIndexLayer-FFywd3yM.js";import"./index-DWVT5TUk.js";import"./index-Bbn-fQIE.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-COT5qunJ.js";import"./redux-toolkit.esm-DTdDgsXo.js";import"./axisSelectors-DdmP9FAk.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-LGmcbH5M.js";import"./tags-1ets24TJ.js";import"./Layer-Cvu2YcsP.js";import"./types-BZh8jxlK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CJCtjk0y.js";import"./index-JOyJnM2M.js";import"./index-AB-WhSIk.js";import"./RechartsWrapper-CtpKzvWd.js";import"./index-D9euYToe.js";import"./fillDefinitions-BOjeUXRf.js";import"./CartesianChart-B7espF8B.js";import"./chartDataContext-Cb_EyGaI.js";import"./CategoricalChart-DyxC2e_O.js";import"./Symbols-BqCPxzZC.js";import"./symbol-DAul6ecX.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D0Kby7Bt.js";import"./Rectangle-Du9PghVe.js";import"./useAnimationId-CqITdkeR.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CwVgL7fW.js";import"./tooltipContext-BpJ8h6Y7.js";import"./ErrorBarContext-RNpgnVOM.js";import"./activeStyles-dnqImqsE.js";import"./SetGraphicalItem-CyNXu8YZ.js";import"./getZIndexFromUnknown-DXuSpyzq.js";import"./useEffectiveDataKey-Bw-1fs6Q.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
