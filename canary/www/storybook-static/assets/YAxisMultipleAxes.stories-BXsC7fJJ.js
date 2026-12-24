import{R as t}from"./iframe-CI4iyica.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DjSBV_vL.js";import{R as l}from"./zIndexSlice-qOJEUn39.js";import{C as x}from"./ComposedChart-DykZU-wq.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-yoe4X7Us.js";import{L as a}from"./Line-CLXrvDvc.js";import{X as c}from"./XAxis-CINE8Eoi.js";import{T as g}from"./Tooltip-CWn77LOn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-srhr2y0C.js";import"./get-DkFe6FfX.js";import"./Label-Kyz10qCs.js";import"./Text-D5Ex4cOd.js";import"./ZIndexLayer-Ci2K6qeh.js";import"./index-C820_adH.js";import"./index-CIw3czyz.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DyMBQ1Fp.js";import"./redux-toolkit.esm-Dw5ZW75S.js";import"./axisSelectors-ox5R-0yr.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bh1hB0_l.js";import"./tags-1ets24TJ.js";import"./Layer-BpvT4k6Z.js";import"./types-u9rwuA6s.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-AFoRVC8a.js";import"./index-BC6qPvh3.js";import"./index-CFjfEa6Y.js";import"./RechartsWrapper-ZbS26mdM.js";import"./index-D4PT38uQ.js";import"./fillDefinitions-UiuDyAT5.js";import"./CartesianChart-CKnCa6w0.js";import"./chartDataContext-Be4msZ70.js";import"./CategoricalChart-CbGDyGXO.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-JI_gDZ4k.js";import"./Rectangle-P5KkurTz.js";import"./useAnimationId-BaecgGHD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CvB4POn4.js";import"./tooltipContext-DTl4eDVn.js";import"./ErrorBarContext-CZMuZQdG.js";import"./activeStyles-CC3G9KDp.js";import"./SetGraphicalItem-BE88Rpeg.js";import"./getZIndexFromUnknown-CVjC4UJc.js";import"./useEffectiveDataKey-CAtjhEaj.js";import"./useIsDotOffScreen-Ca3JuMw8.js";import"./Curve-CNVcLTB2.js";import"./step-CpOVUhWH.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Bwv6aRs2.js";import"./Dot-EksVgZSM.js";import"./Symbols-D5PZYmPK.js";import"./symbol-ChxBkbFk.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CZffDXdm.js";import"./Sector-1aIc6wS-.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
