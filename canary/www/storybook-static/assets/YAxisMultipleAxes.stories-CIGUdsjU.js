import{R as t}from"./iframe-CRI-s_VR.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-C0Z6Lieq.js";import{R as l}from"./zIndexSlice-CJzYzqLB.js";import{C as x}from"./ComposedChart-ClERJUU8.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-EnSsrSRr.js";import{L as a}from"./Line-B5-Fu_Ut.js";import{X as c}from"./XAxis-svif7B8f.js";import{T as g}from"./Tooltip-BCObJbF1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DBm1VC2l.js";import"./get-DkFe6FfX.js";import"./Label-t7W1aGp0.js";import"./Text-DjEFEp56.js";import"./ZIndexLayer-DRo4lx2e.js";import"./index-DLAWzDzB.js";import"./index-zSOqWWK2.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CSY-T7HB.js";import"./redux-toolkit.esm-BzQOVD1R.js";import"./axisSelectors-B6M5cAZT.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DigC5tO3.js";import"./tags-1ets24TJ.js";import"./Layer-CMrZgKdn.js";import"./types-Dvxlu7HY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DdaMGCAN.js";import"./index-CmJsjmjz.js";import"./index-BbybdsZK.js";import"./RechartsWrapper-DY5dWwM1.js";import"./index-GMlzOelA.js";import"./fillDefinitions-ffn-gQpo.js";import"./CartesianChart-Bg4frQtm.js";import"./chartDataContext-DySLBeNR.js";import"./CategoricalChart-DbImi5Ml.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CgoTqq9P.js";import"./Rectangle-Cdxpiyn3.js";import"./useAnimationId-uy-uN1ve.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-hg8Z2hVZ.js";import"./tooltipContext-C0RRwKb0.js";import"./ErrorBarContext-P0OD53YC.js";import"./activeStyles-SpEaJlaZ.js";import"./SetGraphicalItem-Ct0JVK5M.js";import"./getZIndexFromUnknown-CdENk2ye.js";import"./useEffectiveDataKey-Bjhswz_p.js";import"./getRadiusAndStrokeWidthFromDot-CJmldMJY.js";import"./Curve-ClZaq8Q9.js";import"./step-B9HuswIc.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dc6IoQd3.js";import"./Dot-DloWDNj6.js";import"./Symbols-BdClyXBc.js";import"./symbol-BYIkr6hg.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-_R1rEwfv.js";import"./Sector-Bfpbfjpi.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
