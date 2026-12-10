import{r as f,R as e}from"./iframe-DpOk1uds.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CHbjJZdP.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DfFZSuZ3.js";import{C as k}from"./ComposedChart-CzxibR_g.js";import{X as K}from"./XAxis-B4h1fUQb.js";import{L as v}from"./Legend-b_tn0uLJ.js";import{B as a}from"./Bar-BmvrWLtl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DPKLeAfk.js";import"./get-DkFe6FfX.js";import"./Label-CFwP1wSj.js";import"./Text-CPk6yvrQ.js";import"./ZIndexLayer-C2x6ttZZ.js";import"./index-dchfph7W.js";import"./index-QJBFeUJA.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C3pXNYe3.js";import"./redux-toolkit.esm-DaKARlXo.js";import"./axisSelectors-CwjGIVdp.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DqFPhETo.js";import"./tags-1ets24TJ.js";import"./Layer-Bxtcgvwy.js";import"./types-DWibARJ5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BCXgF-Xm.js";import"./index-D8uuI8CH.js";import"./index-Dh9UWSjL.js";import"./RechartsWrapper-Bg0lOnn9.js";import"./index-CkqLOhor.js";import"./fillDefinitions-Cw_ce5HI.js";import"./CartesianChart-uevzGr_y.js";import"./chartDataContext-BZW64Ujk.js";import"./CategoricalChart-VUpH8vDm.js";import"./Symbols-Cx-qYfjg.js";import"./symbol-CB4EnIrM.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CCLQ4_ti.js";import"./Rectangle-CsnSZN8d.js";import"./useAnimationId-Dz-QwnEr.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bplg8ghV.js";import"./tooltipContext-CjdUwxVh.js";import"./ErrorBarContext-ByqWTpmf.js";import"./activeStyles-DzrHxoPR.js";import"./SetGraphicalItem-YYwGglj9.js";import"./getZIndexFromUnknown-Dcm463UG.js";import"./useEffectiveDataKey-lsKNUhT4.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
