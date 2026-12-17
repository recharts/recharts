import{R as e}from"./iframe-CRI-s_VR.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-svif7B8f.js";import{R as h}from"./zIndexSlice-CJzYzqLB.js";import{C as g}from"./ComposedChart-ClERJUU8.js";import{L as x}from"./Line-B5-Fu_Ut.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-BCObJbF1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DBm1VC2l.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-DigC5tO3.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-BzQOVD1R.js";import"./index-DLAWzDzB.js";import"./index-zSOqWWK2.js";import"./Layer-CMrZgKdn.js";import"./Text-DjEFEp56.js";import"./ZIndexLayer-DRo4lx2e.js";import"./Label-t7W1aGp0.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CSY-T7HB.js";import"./types-Dvxlu7HY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DdaMGCAN.js";import"./index-CmJsjmjz.js";import"./index-BbybdsZK.js";import"./axisSelectors-B6M5cAZT.js";import"./RechartsWrapper-DY5dWwM1.js";import"./index-GMlzOelA.js";import"./fillDefinitions-ffn-gQpo.js";import"./CartesianChart-Bg4frQtm.js";import"./chartDataContext-DySLBeNR.js";import"./CategoricalChart-DbImi5Ml.js";import"./getRadiusAndStrokeWidthFromDot-CJmldMJY.js";import"./Curve-ClZaq8Q9.js";import"./step-B9HuswIc.js";import"./path-BBMZd4YL.js";import"./useAnimationId-uy-uN1ve.js";import"./dataEntryStyles-CgoTqq9P.js";import"./ActivePoints-Dc6IoQd3.js";import"./Dot-DloWDNj6.js";import"./activeStyles-SpEaJlaZ.js";import"./Symbols-BdClyXBc.js";import"./symbol-BYIkr6hg.js";import"./ErrorBarContext-P0OD53YC.js";import"./SetGraphicalItem-Ct0JVK5M.js";import"./ActiveShapeUtils-hg8Z2hVZ.js";import"./useEffectiveDataKey-Bjhswz_p.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-_R1rEwfv.js";import"./Rectangle-Cdxpiyn3.js";import"./util-Dxo8gN5i.js";import"./Sector-Bfpbfjpi.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
