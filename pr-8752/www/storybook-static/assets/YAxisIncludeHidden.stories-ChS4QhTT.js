import{r as f,R as e}from"./iframe-CyXca7uZ.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-C9NwZBhp.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-cBNp_1Al.js";import{C as k}from"./ComposedChart-BEc9pa6W.js";import{X as K}from"./XAxis-Bp0dZpyz.js";import{L as v}from"./Legend-Ddi5E432.js";import{B as a}from"./Bar-DEJyxv6W.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-oLZPiW0R.js";import"./get-DkFe6FfX.js";import"./Label-DPDfbe_w.js";import"./Text-G_1DxcV9.js";import"./ZIndexLayer-Bg3iQjMB.js";import"./index-DDW9Caoa.js";import"./index-1pt2_A0w.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-dBEbGTcU.js";import"./redux-toolkit.esm-DHSXzuIJ.js";import"./axisSelectors-ZYxGY_UC.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C8TxjAoV.js";import"./tags-1ets24TJ.js";import"./Layer-DvQ9Ianf.js";import"./types-hWD8Lya1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BKpumRIA.js";import"./index-B7qC11tx.js";import"./index--RuheH4G.js";import"./RechartsWrapper-DWaKDzz1.js";import"./index-BN9vrIg3.js";import"./fillDefinitions-CeSRIWKA.js";import"./CartesianChart-CMSSiAQ5.js";import"./chartDataContext-zjdnhRJX.js";import"./CategoricalChart-Bh_Ie5Da.js";import"./Symbols-B6hJzkZp.js";import"./symbol-CfSL_ueN.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CXgABA36.js";import"./Rectangle-C5cWcVAY.js";import"./useAnimationId-DaIufYW7.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CndXeXQ-.js";import"./tooltipContext-D_v6uMiB.js";import"./ErrorBarContext-Djnm78PX.js";import"./activeStyles-OBIkZwuM.js";import"./SetGraphicalItem-ChpZiN84.js";import"./getZIndexFromUnknown-BWecHGxk.js";import"./useEffectiveDataKey-Bu4lYF27.js";const Ee={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},be=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,be as __namedExportsOrder,Ee as default};
