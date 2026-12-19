import{R as t}from"./iframe-BqLR4U_p.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CjDis4nW.js";import{R as l}from"./zIndexSlice-C4CTaLXg.js";import{C as x}from"./ComposedChart-BkzFgYt7.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CZ9tglmR.js";import{L as a}from"./Line-Yjha-RXN.js";import{X as c}from"./XAxis-DiG00HgZ.js";import{T as g}from"./Tooltip-B3Raae-s.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BFJX902I.js";import"./get-DkFe6FfX.js";import"./Label-CKacyjmh.js";import"./Text-Cm8AZvF6.js";import"./ZIndexLayer-9HLtqZsX.js";import"./index-B26JWaXE.js";import"./index-UUzx3xSb.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B9o8N87k.js";import"./redux-toolkit.esm-Bq63FkI7.js";import"./axisSelectors-k-N9Zcph.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-s3dumznX.js";import"./tags-1ets24TJ.js";import"./Layer-CfAtA66u.js";import"./types-BraAduyh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BLkPvmB6.js";import"./index-CIsSf-Hu.js";import"./index-BC075J-c.js";import"./RechartsWrapper-CaeK40gh.js";import"./index-5ip78uHL.js";import"./fillDefinitions-Dq1jfu72.js";import"./CartesianChart-wpXhVics.js";import"./chartDataContext-BqprnO6W.js";import"./CategoricalChart-BwHwH-9l.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DljlOK2K.js";import"./Rectangle-DXjFsZ6Y.js";import"./useAnimationId-Ck64vs8A.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CKsqTuC1.js";import"./tooltipContext-cPmmQ9ur.js";import"./ErrorBarContext-DBZ7_qOa.js";import"./activeStyles-BFsiLvkc.js";import"./SetGraphicalItem-DAww3anf.js";import"./getZIndexFromUnknown-BOKKMt_o.js";import"./useEffectiveDataKey-CYvuGQTM.js";import"./getMaxDotSize-BWDe5XWM.js";import"./Curve-DfIbKj0Y.js";import"./step-owbv-bTR.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D4n48oi4.js";import"./Dot-Cb9MxhQY.js";import"./Symbols-CUefs_kn.js";import"./symbol-BBYjcViH.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CPgdCGvl.js";import"./Sector-tzeJHe0d.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
