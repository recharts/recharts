import{R as t}from"./iframe-Cn0vt1m3.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-aXZHi1Pq.js";import{R as l}from"./zIndexSlice-DZycfDml.js";import{C as x}from"./ComposedChart-BP06Wg4b.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CgwlG1ez.js";import{L as a}from"./Line-DXFZ6OHO.js";import{X as c}from"./XAxis-B5BiyGuM.js";import{T as g}from"./Tooltip-Bm6u008Q.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-dUStidEe.js";import"./get-DkFe6FfX.js";import"./Label-DERbsxdd.js";import"./Text-5cqgW5Nx.js";import"./ZIndexLayer-KExQuciy.js";import"./index-CusiHegt.js";import"./index-CeW_Gknz.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DYEDFUf0.js";import"./redux-toolkit.esm-COYrQXF9.js";import"./axisSelectors-65H2gooO.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BxP4Xmaa.js";import"./tags-1ets24TJ.js";import"./Layer-BLuxwF41.js";import"./types-DnHpXXGJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-lTq10NaO.js";import"./index-BIDRZzDc.js";import"./index-GHTaOY3Z.js";import"./RechartsWrapper-gwNtRx_I.js";import"./index-Dp7ni2L9.js";import"./fillDefinitions-BEO1cjho.js";import"./CartesianChart-lCiuNe6I.js";import"./chartDataContext-Co5rFxFi.js";import"./CategoricalChart-ZBA_mHXT.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BOnsA8Kt.js";import"./Rectangle-XdFL1V4X.js";import"./useAnimationId-D30qqIiV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DuakjDBC.js";import"./tooltipContext-DniYG7Uo.js";import"./ErrorBarContext-CqUgqN4j.js";import"./activeStyles-BDo0woUc.js";import"./SetGraphicalItem-BIGswzdD.js";import"./getZIndexFromUnknown-qsJDQoaG.js";import"./useEffectiveDataKey-D2ejUlrr.js";import"./getRadiusAndStrokeWidthFromDot-lrdTY94e.js";import"./Curve-Cmb6QCEW.js";import"./step-Fu5OgL-J.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C-U4cHnH.js";import"./Dot-CZ_nk1gj.js";import"./Symbols-BzbQ9c_7.js";import"./symbol-CQdnrPfH.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CKRe4zUS.js";import"./Sector-YrNPmW8r.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
