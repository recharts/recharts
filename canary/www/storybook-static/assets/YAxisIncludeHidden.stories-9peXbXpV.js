import{r as f,R as e}from"./iframe-Dg0OApze.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CaSp2JFR.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-K0e7cwq9.js";import{C as k}from"./ComposedChart-DxMf4MlY.js";import{X as K}from"./XAxis-OHt9ZkEA.js";import{L as v}from"./Legend-CFTYmxYO.js";import{B as a}from"./Bar-C9Qa2JUl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BvkwHEoc.js";import"./get-DkFe6FfX.js";import"./Label-CgCHfKc1.js";import"./Text-ubYeNoFw.js";import"./ZIndexLayer-DZBLlcah.js";import"./index-5jeKbfy6.js";import"./index-DxA36lmE.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-vhUwg9tu.js";import"./redux-toolkit.esm-CcrmWfre.js";import"./axisSelectors-BLsVK6oK.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CCd7O-4U.js";import"./tags-1ets24TJ.js";import"./Layer-BUFgwAk8.js";import"./types-B1duOLJz.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CkcYixV_.js";import"./index-BvnJW12I.js";import"./index-DvGm2h5c.js";import"./RechartsWrapper-5RbGqPKw.js";import"./index-Di9YHrPk.js";import"./fillDefinitions-CUXPHaAd.js";import"./CartesianChart-BuoCHduU.js";import"./chartDataContext-IXq7Ngsx.js";import"./CategoricalChart-Dl1KU4pe.js";import"./Symbols--h7SfNVf.js";import"./symbol-CMbEtWjJ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-bnCIzMVH.js";import"./Rectangle-Bm9BUfUj.js";import"./useAnimationId-BNvEOK4Y.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CLDnqAnM.js";import"./tooltipContext-CA-145Yh.js";import"./ErrorBarContext-CRyUcWrZ.js";import"./activeStyles-1MI0pOWu.js";import"./SetGraphicalItem-Ch5O3nDd.js";import"./getZIndexFromUnknown-Dbiu2biW.js";import"./useEffectiveDataKey-D9rj4eJT.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
