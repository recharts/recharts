import{r as f,R as e}from"./iframe-BqLR4U_p.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CjDis4nW.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C4CTaLXg.js";import{C as k}from"./ComposedChart-BkzFgYt7.js";import{X as K}from"./XAxis-DiG00HgZ.js";import{L as v}from"./Legend-C82SS0eF.js";import{B as a}from"./Bar-CZ9tglmR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BFJX902I.js";import"./get-DkFe6FfX.js";import"./Label-CKacyjmh.js";import"./Text-Cm8AZvF6.js";import"./ZIndexLayer-9HLtqZsX.js";import"./index-B26JWaXE.js";import"./index-UUzx3xSb.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B9o8N87k.js";import"./redux-toolkit.esm-Bq63FkI7.js";import"./axisSelectors-k-N9Zcph.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-s3dumznX.js";import"./tags-1ets24TJ.js";import"./Layer-CfAtA66u.js";import"./types-BraAduyh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BLkPvmB6.js";import"./index-CIsSf-Hu.js";import"./index-BC075J-c.js";import"./RechartsWrapper-CaeK40gh.js";import"./index-5ip78uHL.js";import"./fillDefinitions-Dq1jfu72.js";import"./CartesianChart-wpXhVics.js";import"./chartDataContext-BqprnO6W.js";import"./CategoricalChart-BwHwH-9l.js";import"./Symbols-CUefs_kn.js";import"./symbol-BBYjcViH.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DljlOK2K.js";import"./Rectangle-DXjFsZ6Y.js";import"./useAnimationId-Ck64vs8A.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CKsqTuC1.js";import"./tooltipContext-cPmmQ9ur.js";import"./ErrorBarContext-DBZ7_qOa.js";import"./activeStyles-BFsiLvkc.js";import"./SetGraphicalItem-DAww3anf.js";import"./getZIndexFromUnknown-BOKKMt_o.js";import"./useEffectiveDataKey-CYvuGQTM.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
