import{r as f,R as e}from"./iframe--UuyRERj.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-D9Z4KRKb.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-B5n7GjQ-.js";import{C as k}from"./ComposedChart-Do3uc3kR.js";import{X as K}from"./XAxis-DFbZo59S.js";import{L as v}from"./Legend-DH9gfrjf.js";import{B as a}from"./Bar-Bet1eq5k.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CbucHmTZ.js";import"./get-DkFe6FfX.js";import"./Label-D0d-GNkI.js";import"./Text-CIQ7w_ge.js";import"./ZIndexLayer-D3kvkm1s.js";import"./index-BHU3mp2Z.js";import"./index-D5U73YV_.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CvKBFLic.js";import"./redux-toolkit.esm-BOZ4Wwfx.js";import"./axisSelectors-CtRXKw0L.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bkzglt8X.js";import"./tags-1ets24TJ.js";import"./Layer-BZn3XUZm.js";import"./types-B9590-h_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CoQvOnOx.js";import"./index-CnA5D13D.js";import"./index-C6sD-Z8z.js";import"./RechartsWrapper-D5rdYYeG.js";import"./index-Bh-D7Ol0.js";import"./fillDefinitions-66E_OzaM.js";import"./CartesianChart-DZcyOivp.js";import"./chartDataContext-B73dBLeh.js";import"./CategoricalChart-D0rty2h-.js";import"./Symbols-DurbBfCE.js";import"./symbol-VdMZWKfM.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DC99ItmK.js";import"./Rectangle-DgcV1lp0.js";import"./useAnimationId-DXNvmcM1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C72gh34d.js";import"./tooltipContext-C1aZ-OET.js";import"./ErrorBarContext-CIf-x85_.js";import"./activeStyles-DbNOpgUx.js";import"./SetGraphicalItem-BLJpGRph.js";import"./getZIndexFromUnknown-pKLNu7Lg.js";import"./useEffectiveDataKey-BiW6GRzU.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
