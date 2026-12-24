import{R as e}from"./iframe-DuGtMXo8.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DgezNN4C.js";import{R as h}from"./zIndexSlice-7YlMwvJ_.js";import{C as g}from"./ComposedChart-Dl8Aculc.js";import{L as x}from"./Line-xAI0Ij0q.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-B0QD4Pi0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bc9ZY2UG.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-B0ausRGB.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-27tDgvDs.js";import"./index-DRPugDud.js";import"./index-D0pVnLPm.js";import"./Layer-Bc4rQnea.js";import"./Text-Cx-gqgg0.js";import"./ZIndexLayer-D_u4lgi8.js";import"./Label-DFYFvgCA.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-_2f1joXy.js";import"./types-B2WQ77Fl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CY4mB3sa.js";import"./index-DLeuxAqO.js";import"./index-Bo72gMnF.js";import"./axisSelectors-EvKyCabM.js";import"./RechartsWrapper-BJBUEv6C.js";import"./index-Dl9HgCjp.js";import"./fillDefinitions-BQ5RDFc9.js";import"./CartesianChart-CwuBP1_E.js";import"./chartDataContext-COiWtvxX.js";import"./CategoricalChart-D_2iADmF.js";import"./useIsDotOffScreen-LoAIFQGy.js";import"./dataEntryStyles-i_TLo9ST.js";import"./Curve-BRfEAaRI.js";import"./step-ByUCruET.js";import"./path-BBMZd4YL.js";import"./useAnimationId-lnGfYU21.js";import"./ActivePoints-D7H6U2N7.js";import"./Dot-BuHKRqKT.js";import"./Symbols-DcQq37iA.js";import"./symbol-E3fprlUo.js";import"./activeStyles-BhY1i0AX.js";import"./ErrorBarContext-cwLCBHom.js";import"./SetGraphicalItem-8nGItig0.js";import"./ActiveShapeUtils-lB23GbPH.js";import"./useEffectiveDataKey-DUbqpPFJ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D6qf6Nl0.js";import"./Rectangle-CNEk9a82.js";import"./util-Dxo8gN5i.js";import"./Sector-D27s-ums.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
