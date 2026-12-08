import{R as t}from"./iframe-CKMJOeJV.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CRj7Y09B.js";import{R as l}from"./zIndexSlice-BowowWZQ.js";import{C as x}from"./ComposedChart-C7dUHYeV.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B7Ec82eK.js";import{L as a}from"./Line-CdBtn52O.js";import{X as c}from"./XAxis-DNNvyAeu.js";import{T as g}from"./Tooltip-DUdigXbo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cu5dNeQg.js";import"./get-cmkoey9f.js";import"./Label-CLCn3YXH.js";import"./Text-DqFQfrj8.js";import"./ZIndexLayer-BM_MvMEU.js";import"./index-Ch2-qKbM.js";import"./index-CfHqqt8-.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Diz4bXtK.js";import"./redux-toolkit.esm-CRsnA5u2.js";import"./axisSelectors-DVcHIbCr.js";import"./diverging-W9YKZG52.js";import"./CartesianAxis-BnyZat7z.js";import"./Layer-4zao4VCJ.js";import"./types-Bv-2UJcW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-8gNpRCZx.js";import"./index-4JoHcLgc.js";import"./index-QUMGj96c.js";import"./RechartsWrapper-S6QvhnWJ.js";import"./index-CQ4de5om.js";import"./fillDefinitions-tNIqIIiM.js";import"./CartesianChart-B8lz9SED.js";import"./chartDataContext-unc28mDj.js";import"./CategoricalChart-Dg2KcAPX.js";import"./dataEntryStyles-MtPEmRD-.js";import"./Rectangle-DuzvtCCp.js";import"./useAnimationId-DAgGIdW9.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BbUn4DnO.js";import"./tooltipContext-sc-E9dgF.js";import"./ErrorBarContext-DHkYNe-U.js";import"./activeStyles-rRgCVYOI.js";import"./SetGraphicalItem-D6qtTAug.js";import"./getZIndexFromUnknown-YMhTEhrD.js";import"./useEffectiveDataKey-Dsr2DoWu.js";import"./useZoomAwareAnimation-C4WgXsvk.js";import"./omit-GinWiKZO.js";import"./isArguments-C3EsF7Rg.js";import"./getRadiusAndStrokeWidthFromDot-BUrZdoYM.js";import"./Curve-Dy83wjen.js";import"./step-Bgp__kIG.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BV52Nj1f.js";import"./Dot-DRo6mmMO.js";import"./Symbols-CAIctr_a.js";import"./symbol-DQG3O3V0.js";import"./getUniqPayload-0vb-igae.js";import"./uniqBy-B641URGq.js";import"./iteratee-qj1-l8Hb.js";import"./Cross-JhA9IBle.js";import"./Sector-FTgsGYyD.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
