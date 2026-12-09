import{R as t}from"./iframe-Dg0OApze.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CaSp2JFR.js";import{R as l}from"./zIndexSlice-K0e7cwq9.js";import{C as x}from"./ComposedChart-DxMf4MlY.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C9Qa2JUl.js";import{L as a}from"./Line-B56RSl92.js";import{X as c}from"./XAxis-OHt9ZkEA.js";import{T as g}from"./Tooltip-CQPTD3SX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BvkwHEoc.js";import"./get-DkFe6FfX.js";import"./Label-CgCHfKc1.js";import"./Text-ubYeNoFw.js";import"./ZIndexLayer-DZBLlcah.js";import"./index-5jeKbfy6.js";import"./index-DxA36lmE.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-vhUwg9tu.js";import"./redux-toolkit.esm-CcrmWfre.js";import"./axisSelectors-BLsVK6oK.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CCd7O-4U.js";import"./tags-1ets24TJ.js";import"./Layer-BUFgwAk8.js";import"./types-B1duOLJz.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CkcYixV_.js";import"./index-BvnJW12I.js";import"./index-DvGm2h5c.js";import"./RechartsWrapper-5RbGqPKw.js";import"./index-Di9YHrPk.js";import"./fillDefinitions-CUXPHaAd.js";import"./CartesianChart-BuoCHduU.js";import"./chartDataContext-IXq7Ngsx.js";import"./CategoricalChart-Dl1KU4pe.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-bnCIzMVH.js";import"./Rectangle-Bm9BUfUj.js";import"./useAnimationId-BNvEOK4Y.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CLDnqAnM.js";import"./tooltipContext-CA-145Yh.js";import"./ErrorBarContext-CRyUcWrZ.js";import"./activeStyles-1MI0pOWu.js";import"./SetGraphicalItem-Ch5O3nDd.js";import"./getZIndexFromUnknown-Dbiu2biW.js";import"./useEffectiveDataKey-D9rj4eJT.js";import"./getRadiusAndStrokeWidthFromDot-DiH2VZj2.js";import"./Curve-B65qKMTI.js";import"./step-exf79UAw.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C1uGrU3B.js";import"./Dot-4LyMEdVD.js";import"./Symbols--h7SfNVf.js";import"./symbol-CMbEtWjJ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-YvhZIUc0.js";import"./Sector-B-bYfTHV.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
