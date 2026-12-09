import{r as f,R as e}from"./iframe-BKGJjFnC.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-C0eZ9I1x.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BiAifgCT.js";import{C as k}from"./ComposedChart-mfzYA23c.js";import{X as K}from"./XAxis-Bn_ez5z0.js";import{L as v}from"./Legend-D04EKDdM.js";import{B as a}from"./Bar-Di57YNEW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BKOrA6TO.js";import"./get-DkFe6FfX.js";import"./Label-CGWji9dC.js";import"./Text--IS52FDy.js";import"./ZIndexLayer-DCPOrcaw.js";import"./index-DTmK0uWN.js";import"./index-CMji2Oew.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Db_niTfN.js";import"./redux-toolkit.esm-B8_ZRrOU.js";import"./axisSelectors-D4E5BNrB.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D3uQ236U.js";import"./tags-1ets24TJ.js";import"./Layer-BDPZfIoX.js";import"./types-CwBHeChl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DzGtIJeK.js";import"./index-DUHiiU4S.js";import"./index-B1u2Jduj.js";import"./RechartsWrapper-C4p7XybG.js";import"./index-CmaQj0-2.js";import"./fillDefinitions-w3X5B2wL.js";import"./CartesianChart-D-Lj7L5n.js";import"./chartDataContext-eicXhT1b.js";import"./CategoricalChart-dqq0SJJ3.js";import"./Symbols-Ckh_JpNO.js";import"./symbol-CX5-4cGS.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DgzChN0y.js";import"./Rectangle-BdOOEwpu.js";import"./useAnimationId-COQFA1mP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DoY7ODZj.js";import"./tooltipContext-DOdPIitI.js";import"./ErrorBarContext-BZ4w27Ep.js";import"./activeStyles-WWAobHtA.js";import"./SetGraphicalItem-Bq-gJoYF.js";import"./getZIndexFromUnknown-C3eajWuO.js";import"./useEffectiveDataKey-n1mgwaTX.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
